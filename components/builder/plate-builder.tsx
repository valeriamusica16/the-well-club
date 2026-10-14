"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Link2, Sparkles } from "lucide-react";

import { PlateChart, type PlateSegment } from "@/components/builder/plate-chart";
import { AllergenChips, AllergenList } from "@/components/nutrition/allergens";
import { AnimatedValue } from "@/components/nutrition/animated-value";
import { InsightList } from "@/components/nutrition/insight-list";
import { MacroBar, MacroLegend } from "@/components/nutrition/macro-bar";
import { OptionGroups } from "@/components/product/option-groups";
import { Button } from "@/components/ui/button";
import { useOrigin } from "@/hooks/use-browser";
import { plateShareUrl, setPlateSelection, updatePlateGroup, usePlateSelection } from "@/hooks/use-plate";
import { getProduct, PLATE_GROUPS, productImage, type Option, type OptionGroup, type RecipeItem } from "@/lib/catalog";
import { copyLink } from "@/lib/clipboard";
import { formatDelta, formatPrice } from "@/lib/format";
import { getIngredient } from "@/lib/ingredients";
import { productInsights } from "@/lib/insights";
import { priceFor, recipeFor, selectedOptions, summarize, type Selection } from "@/lib/nutrition";
import { menuLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const PLATE = getProduct("arma-tu-plato")!;

type Metric = "peso" | "kcal" | "proteina";

const METRICS: { id: Metric; label: string; unit: string }[] = [
  { id: "peso", label: "Por peso", unit: "peso" },
  { id: "kcal", label: "Por calorías", unit: "calorías" },
  { id: "proteina", label: "Por proteína", unit: "proteína" },
];

const SEGMENTS: PlateSegment[] = [
  { key: "base", label: "Mezclum", color: getIngredient("mixedGreens").color },
  ...PLATE_GROUPS.flatMap((group) =>
    group.options.map((option) => ({
      key: `${group.id}:${option.id}`,
      label: option.label,
      color: option.items?.[0] ? getIngredient(option.items[0].id).color : "#cccccc",
    })),
  ),
];

const PRESETS: { id: string; label: string; note: string; selection: Selection }[] = [
  {
    id: "post-entreno",
    label: "Post-entreno",
    note: "Proteína alta para recuperar",
    selection: { proteina: ["pollo"], carb: ["quinoa"], frutas: ["fresas", "manzana"], cream: ["cottage"], nuts: ["garbanzos", "girasol"], vinagreta: ["cilantro"] },
  },
  {
    id: "ligero",
    label: "Ligero y fresco",
    note: "Menos calorías, igual de saciante",
    selection: { proteina: ["salmon"], carb: ["pasta"], frutas: ["fresas", "tomates"], cream: ["cottage"], nuts: ["datiles", "quinoa-crocante"], vinagreta: ["balsamica"] },
  },
  {
    id: "plant-based",
    label: "Plant-based",
    note: "Sin carne ni pescado",
    selection: { proteina: ["tortas"], carb: ["quinoa"], frutas: ["manzana", "fresas"], cream: ["hummus"], nuts: ["garbanzos", "girasol"], vinagreta: ["balsamica"] },
  },
  {
    id: "omega-3",
    label: "Omega 3",
    note: "Salmón, aguacate y nueces",
    selection: { proteina: ["salmon"], carb: ["pasta"], frutas: ["tomates", "manzana"], cream: ["guacamole"], nuts: ["polvo", "girasol"], vinagreta: ["trufada"] },
  },
];

function metricOf(items: RecipeItem[], metric: Metric) {
  if (metric === "peso") return items.reduce((sum, item) => sum + item.g, 0);
  const totals = summarize(items).totals;
  return metric === "kcal" ? totals.kcal : totals.protein;
}

function segmentValues(selection: Selection, metric: Metric) {
  const values: Record<string, number> = { base: metricOf(PLATE.base, metric) };
  for (const { group, option } of selectedOptions(PLATE_GROUPS, selection)) {
    values[`${group.id}:${option.id}`] = metricOf(option.items ?? [], metric);
  }
  return values;
}

function sameSelection(a: Selection, b: Selection) {
  return PLATE_GROUPS.every((group) => {
    const left = [...(a[group.id] ?? [])].sort().join();
    const right = [...(b[group.id] ?? [])].sort().join();
    return left === right;
  });
}

type Idea = { key: string; title: string; text: string; group: OptionGroup; to: Option };

function swapIdeas(selection: Selection): Idea[] {
  const base = summarize(recipeFor(PLATE, selection)).totals;
  const candidates = PLATE_GROUPS.filter((group) => group.max === 1).flatMap((group) => {
    const currentId = selection[group.id]?.[0];
    const from = group.options.find((option) => option.id === currentId);
    return group.options
      .filter((option) => option.id !== currentId)
      .map((to) => {
        const next = summarize(recipeFor(PLATE, { ...selection, [group.id]: [to.id] })).totals;
        return {
          group,
          from,
          to,
          surcharge: (to.price ?? 0) - (from?.price ?? 0),
          kcal: next.kcal - base.kcal,
          protein: next.protein - base.protein,
          fiber: next.fiber - base.fiber,
        };
      });
  });

  const phrase = (candidate: (typeof candidates)[number]) =>
    candidate.from ? `${candidate.to.label} en vez de ${candidate.from.label.toLowerCase()}` : `Suma ${candidate.to.label.toLowerCase()}`;
  const price = (surcharge: number) => (surcharge > 0 ? ` · +${formatPrice(surcharge)}` : "");

  const ideas: Idea[] = [];
  const protein = candidates.filter((candidate) => candidate.protein >= 3).sort((a, b) => b.protein - a.protein)[0];
  if (protein) {
    ideas.push({
      key: "protein",
      title: "¿Más proteína?",
      text: `${phrase(protein)}: ${formatDelta(protein.protein, "g")} de proteína${price(protein.surcharge)}.`,
      group: protein.group,
      to: protein.to,
    });
  }
  const lighter = candidates.filter((candidate) => candidate.kcal <= -35 && candidate !== protein).sort((a, b) => a.kcal - b.kcal)[0];
  if (lighter) {
    ideas.push({
      key: "lighter",
      title: "¿Algo más ligero?",
      text: `${phrase(lighter)}: ${formatDelta(lighter.kcal, "kcal")}${price(lighter.surcharge)}.`,
      group: lighter.group,
      to: lighter.to,
    });
  }
  const fiber = candidates.filter((candidate) => candidate.fiber >= 1.5 && candidate !== protein && candidate !== lighter).sort((a, b) => b.fiber - a.fiber)[0];
  if (fiber && ideas.length < 2) {
    ideas.push({
      key: "fiber",
      title: "¿Más fibra?",
      text: `${phrase(fiber)}: ${formatDelta(fiber.fiber, "g")} de fibra${price(fiber.surcharge)}.`,
      group: fiber.group,
      to: fiber.to,
    });
  }
  return ideas;
}

function Stat({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="border-l border-foreground/15 pl-3 first:border-l-0 first:pl-0">
      <p className="eyebrow text-[0.5625rem] text-muted-foreground sm:text-[0.625rem]">{label}</p>
      <p className="mt-1 font-display text-2xl leading-none font-extrabold tracking-[-0.04em]">
        <AnimatedValue value={value} kind="macro" />
        <span className="ml-0.5 text-sm font-bold tracking-normal">{unit}</span>
      </p>
    </div>
  );
}

export function PlateBuilder({ headingLevel = "section" }: { headingLevel?: "section" | "page" }) {
  const selection = usePlateSelection();
  const [metric, setMetric] = useState<Metric>("peso");
  const origin = useOrigin();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const summary = useMemo(() => summarize(recipeFor(PLATE, selection)), [selection]);
  const values = useMemo(() => segmentValues(selection, metric), [selection, metric]);
  const ideas = useMemo(() => swapIdeas(selection), [selection]);
  const insights = useMemo(() => productInsights(summary), [summary]);
  const price = priceFor(PLATE, selection);
  const activePreset = PRESETS.find((preset) => sameSelection(preset.selection, selection))?.id;
  const metricInfo = METRICS.find((item) => item.id === metric)!;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "-30% 0px -30% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const share = () => copyLink(plateShareUrl(origin, selection));

  return (
    <div ref={rootRef}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow mr-2 flex items-center gap-1.5 text-muted-foreground">
          <Sparkles className="size-3.5" />
          Combinaciones de nutricionista
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => setPlateSelection(preset.selection)}
            aria-pressed={activePreset === preset.id}
            title={preset.note}
            className={cn(
              "h-9 cursor-pointer border px-3.5 font-mono text-[0.6875rem] tracking-[0.08em] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activePreset === preset.id ? "border-foreground bg-foreground text-background" : "border-foreground/25 hover:border-foreground",
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-8 flex items-center gap-4 border border-foreground/15 bg-card p-3">
            <div className="relative size-20 shrink-0 overflow-hidden bg-photo sm:size-24">
              <Image src={productImage("arma-tu-plato")} alt="Arma tu plato servido en The Well Club" fill sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold uppercase">Arma tu plato · Personal</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">
                Los mismos 6 pasos de su carta. Cada elección suma sus gramos reales y el plato se recalcula al instante.
              </p>
            </div>
          </div>
          <OptionGroups
            groups={PLATE_GROUPS}
            selection={selection}
            onChange={updatePlateGroup}
            variant="tiles"
            numbered
          />
        </div>

        <aside className="order-first lg:order-none lg:col-span-5" aria-label="Resumen nutricional de tu plato">
          <div className="border-2 border-foreground bg-card lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2.5">
              <p className="eyebrow flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/40 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-foreground" />
                </span>
                {headingLevel === "page" ? "Tu plato" : "Tu plato · en vivo"}
              </p>
              <p className="font-mono text-[0.6875rem] text-muted-foreground tabular">≈ {Math.round(summary.grams)} g</p>
            </div>

            <div className="px-4 pt-4 pb-5 sm:px-6">
              <div className="mb-4 grid grid-cols-3 border border-foreground/20 p-0.5" role="radiogroup" aria-label="Ver composición">
                {METRICS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={metric === item.id}
                    onClick={() => setMetric(item.id)}
                    className={cn(
                      "h-8 cursor-pointer font-mono text-[0.625rem] tracking-[0.08em] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      metric === item.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <PlateChart
                segments={SEGMENTS}
                values={values}
                unit={metricInfo.unit}
                center={
                  <div>
                    <AnimatedValue value={summary.totals.kcal} className="block font-display text-[2.6rem] leading-none font-extrabold tracking-[-0.05em]" />
                    <span className="eyebrow text-muted-foreground">kcal</span>
                  </div>
                }
              />

              <div className="mt-6 grid grid-cols-4 gap-3 border-t-2 border-foreground pt-4">
                <Stat label="Proteína" value={summary.totals.protein} unit="g" />
                <Stat label="Carbs" value={summary.totals.carbs} unit="g" />
                <Stat label="Grasa" value={summary.totals.fat} unit="g" />
                <Stat label="Fibra" value={summary.totals.fiber} unit="g" />
              </div>
              <MacroBar nutrients={summary.totals} className="mt-4 h-2" />
              <MacroLegend nutrients={summary.totals} className="mt-2" />

              <div className="mt-5 border-t border-foreground/15 pt-4">
                <p className="eyebrow mb-2 text-muted-foreground">Alérgenos de tu plato</p>
                <AllergenChips ids={summary.allergens.map((hit) => hit.id)} max={6} />
              </div>

              <div className="mt-5 flex items-end justify-between gap-4 border-t border-foreground/15 pt-4">
                <div>
                  <p className="eyebrow text-muted-foreground">Precio en carta</p>
                  <AnimatedValue value={price} kind="price" className="mt-1 block font-display text-2xl font-extrabold tracking-[-0.03em]" />
                </div>
                <p className="max-w-[11rem] text-right text-xs text-muted-foreground">El salmón suma $ 11.000. Lo demás está incluido.</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button asChild>
                  <a href={menuLink("arma-tu-plato")} target="_blank" rel="noreferrer">
                    Pedir
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="outline" onClick={share} disabled={!origin}>
                  <Link2 />
                  Compartir
                </Button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-14 grid gap-10 border-t-2 border-foreground pt-8 lg:grid-cols-3">
        <section aria-label="Ideas de cambio">
          <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase">Ideas de cambio</h3>
          <p className="mt-1 text-sm text-muted-foreground">Opciones, no reglas. Pruébalas y mira cómo cambia tu plato.</p>
          <ul className="mt-4 grid gap-2">
            {ideas.map((idea) => (
              <li key={idea.key} className="flex items-center justify-between gap-3 border border-foreground/15 bg-card p-3">
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold uppercase">{idea.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{idea.text}</span>
                </span>
                <Button size="sm" variant="outline" onClick={() => updatePlateGroup(idea.group.id, [idea.to.id])}>
                  Probar
                </Button>
              </li>
            ))}
            {!ideas.length && <li className="text-sm text-muted-foreground">Tu combinación ya está muy equilibrada.</li>}
          </ul>
        </section>
        <section aria-label="Alérgenos con su origen">
          <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase">Alérgenos, con su origen</h3>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">Se actualizan con cada elección.</p>
          <AllergenList summary={summary} />
        </section>
        <section aria-label="Notas de nutricionista">
          <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase">Notas de nutricionista</h3>
          <p className="mt-1 mb-2 text-sm text-muted-foreground">Lo que vale la pena saber de tu plato.</p>
          <InsightList insights={insights.slice(0, 3)} />
        </section>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t-2 border-foreground bg-card/95 px-4 py-2.5 backdrop-blur transition-transform duration-300 lg:hidden print-hidden",
          inView ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!inView}
      >
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="grid flex-1 grid-cols-4 gap-2 font-mono text-[0.625rem] uppercase">
            <span>
              <AnimatedValue value={summary.totals.kcal} className="block font-display text-base font-extrabold" />
              kcal
            </span>
            <span>
              <AnimatedValue value={summary.totals.protein} kind="macro" className="block font-display text-base font-extrabold" />
              prot
            </span>
            <span>
              <AnimatedValue value={summary.totals.carbs} kind="macro" className="block font-display text-base font-extrabold" />
              carbs
            </span>
            <span>
              <AnimatedValue value={summary.totals.fat} kind="macro" className="block font-display text-base font-extrabold" />
              grasa
            </span>
          </div>
          <Button asChild size="sm" tabIndex={inView ? 0 : -1}>
            <a href={menuLink("arma-tu-plato")} target="_blank" rel="noreferrer">
              {formatPrice(price)}
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
