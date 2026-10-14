import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AllergenList } from "@/components/nutrition/allergens";
import { MacroBar, MacroLegend } from "@/components/nutrition/macro-bar";
import { SectionHeading } from "@/components/site/section-heading";
import { CARTA_TAG_LABELS, cartaTags } from "@/lib/carta-tags";
import { getProduct, PRODUCTS, productImage, type Product } from "@/lib/catalog";
import { STATED_PROTEIN, WELLDOSE_TAGS } from "@/lib/findings";
import { formatMacro, formatPrice, formatWhole } from "@/lib/format";
import { nutritionFor } from "@/lib/nutrition";

const EXAMPLE = getProduct("classic-smoothie") as Product;
const SUMMARY = nutritionFor(EXAMPLE);

const UNKNOWN = ["Calorías", "Carbohidratos", "Grasas", "Proteína total", "¿Lleva leche o huevo?"];

export function CompareSection() {
  const totals = SUMMARY.totals;
  return (
    <section aria-labelledby="hoy-title" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <SectionHeading
        id="hoy-title"
        index="01"
        eyebrow="La idea"
        title={
          <>
            Ya cuentan la proteína. <span className="italic">Ahora, todo lo demás_</span>
          </>
        }
        lead="Su carta ya comunica los 20 g de proteína de cada bebida. La capa nutricional toma esa misma carta y le suma lo que la persona necesita para decidir con tranquilidad: macros, calorías, ingredientes y alérgenos, con su origen."
      />

      <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.25fr] lg:gap-6">
        <div className="flex flex-col">
          <p className="eyebrow mb-3 text-muted-foreground">Hoy · carta niceeat</p>
          <div className="flex flex-1 flex-col border border-dashed border-foreground/30 p-4 sm:p-5">
            <div className="flex gap-4 rounded-[10px] bg-card p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]">
              <div className="min-w-0 flex-1">
                <p className="text-[0.9375rem] font-bold">{EXAMPLE.name}</p>
                <p className="mt-1 line-clamp-3 text-[0.8125rem] leading-snug text-muted-foreground">{EXAMPLE.description}</p>
                <p className="mt-2 text-[0.875rem] font-semibold">{formatPrice(EXAMPLE.price)}</p>
                <ul className="mt-2.5 flex flex-wrap gap-1">
                  {cartaTags(EXAMPLE.slug).map((tag) => (
                    <li key={tag} className="rounded-full bg-muted px-2 py-0.5 text-[0.6875rem] text-muted-foreground">
                      {CARTA_TAG_LABELS[tag]}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-photo">
                <Image src={productImage(EXAMPLE.slug)} alt={EXAMPLE.name} fill sizes="96px" className="object-cover" />
              </div>
            </div>
            <p className="mt-6 eyebrow text-muted-foreground">Lo que la persona aún no sabe</p>
            <ul className="mt-3 grid gap-px border border-foreground/10 bg-foreground/10">
              {UNKNOWN.map((item) => (
                <li key={item} className="flex items-center justify-between bg-background px-3 py-2.5 text-sm">
                  {item}
                  <span className="font-mono text-muted-foreground">?</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center py-1 lg:pt-8" aria-hidden="true">
          <span className="grid size-11 place-items-center border-2 border-foreground bg-background">
            <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
          </span>
        </div>

        <div className="flex flex-col">
          <p className="eyebrow mb-3">Con la capa nutricional</p>
          <div className="flex flex-1 flex-col border-2 border-foreground bg-card">
            <div className="grid grid-cols-[auto_1fr] gap-4 border-b border-foreground/15 p-4 sm:p-5">
              <div className="relative size-24 overflow-hidden bg-photo sm:size-28">
                <Image src={productImage(EXAMPLE.slug)} alt="" fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl leading-none font-extrabold tracking-[-0.03em] uppercase">{EXAMPLE.name}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {EXAMPLE.serving} · {formatPrice(EXAMPLE.price)} · con crema de maní
                </p>
                <dl className="mt-3 grid grid-cols-4 gap-2">
                  {[
                    ["Kcal", formatWhole(totals.kcal), ""],
                    ["Proteína", formatMacro(totals.protein), "g"],
                    ["Carbs", formatMacro(totals.carbs), "g"],
                    ["Grasa", formatMacro(totals.fat), "g"],
                  ].map(([label, value, unit]) => (
                    <div key={label}>
                      <dt className="eyebrow text-[0.5625rem] text-muted-foreground">{label}</dt>
                      <dd className="font-display text-xl leading-tight font-extrabold tracking-[-0.04em] sm:text-2xl">
                        {value}
                        {unit && <span className="ml-0.5 text-xs">{unit}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <MacroBar nutrients={totals} className="h-2" />
              <MacroLegend nutrients={totals} className="mt-2" />
              <p className="mt-6 eyebrow text-muted-foreground">Alérgenos, con su origen</p>
              <AllergenList summary={SUMMARY} className="mt-2" />
            </div>
            <Link
              href={`/carta/${EXAMPLE.slug}`}
              className="mt-auto flex items-center justify-between border-t-2 border-foreground px-4 py-3.5 font-display text-sm font-bold tracking-[0.06em] uppercase transition-colors hover:bg-foreground hover:text-background sm:px-5"
            >
              Ver la ficha completa
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <dl className="mt-14 grid gap-px border-y-2 border-foreground bg-foreground/15 sm:grid-cols-3">
        {[
          {
            value: `+${formatMacro(STATED_PROTEIN.averageExtra)} g`,
            text: `de proteína extra, en promedio, en los ${STATED_PROTEIN.count} productos que comunican ${STATED_PROTEIN.grams} g. La leche de almendras, la avena, la fruta y las cremas también suman.`,
          },
          {
            value: `${WELLDOSE_TAGS.missingDairyAndEgg} de ${WELLDOSE_TAGS.count}`,
            text: "productos con proteína Welldose no indican leche ni huevo en la carta, aunque su etiqueta los declara. La capa los detecta desde los ingredientes.",
          },
          {
            value: String(PRODUCTS.length),
            text: "fichas completas, cada una enlazada a su producto en la carta niceeat para pedir como siempre.",
          },
        ].map((item) => (
          <div key={item.value} className="bg-background py-6 sm:px-6 sm:first:pl-0">
            <dt className="font-display text-5xl font-extrabold tracking-[-0.05em] sm:text-6xl">{item.value}</dt>
            <dd className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
