"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AllergenChips } from "@/components/nutrition/allergens";
import { AnimatedValue } from "@/components/nutrition/animated-value";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-browser";
import { getProduct, productImage, type Product } from "@/lib/catalog";
import { formatMacro } from "@/lib/format";
import { nutritionFor, type Summary } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const HERO_SLUGS = ["promatcha-iced-or-hot", "pink-smoothie", "problue-iced-or-hot", "classic-smoothie"];
const ROTATE_MS = 5600;

const ANCHORS = [
  { label: { left: "3%", top: "24%" }, from: [27, 24], to: [45, 53] },
  { label: { right: "3%", top: "44%" }, from: [73, 44], to: [60, 58] },
  { label: { left: "3%", top: "62%" }, from: [27, 62], to: [42, 70] },
] as const;

type Callout = { title: string; value: string };

function calloutsFor(summary: Summary): Callout[] {
  const welldose = summary.contributions.find((item) => item.id === "welldose");
  const milk = summary.contributions.find((item) => item.id === "almondMilk");
  const flavor = summary.contributions.find((item) => item.id !== "welldose" && item.id !== "almondMilk");
  return [
    welldose && { title: "Proteína Welldose", value: `${formatMacro(welldose.nutrients.protein)} g de proteína` },
    flavor && { title: flavor.name, value: `${formatMacro(flavor.grams)} g` },
    milk && { title: "Leche de almendras", value: `${milk.grams} ml` },
  ].filter((item): item is Callout => Boolean(item));
}

const HERO = HERO_SLUGS.map((slug) => {
  const product = getProduct(slug) as Product;
  const summary = nutritionFor(product);
  return { product, summary, callouts: calloutsFor(summary) };
});

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const active = HERO[index];

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % HERO.length), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reducedMotion]);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-16 lg:pb-24">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-foreground" aria-hidden="true" />
            The Well Club · Capa nutricional
          </p>
          <h1 id="hero-title" className="mt-6 font-display text-[3.75rem] leading-[0.82] font-extrabold tracking-[-0.055em] uppercase sm:text-[6.5rem] xl:text-[8.25rem]">
            Eat well.
            <span className="block italic">Know well_</span>
          </h1>
          <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg">
            Proteína, carbohidratos, grasas, calorías, ingredientes y alérgenos de cada producto de su carta. Y un <span className="font-semibold text-foreground">Arma tu plato</span> que muestra, en vivo, cómo queda cada elección.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button asChild size="lg">
              <Link href="#arma-tu-plato">
                Arma tu plato
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#carta">Ver la carta con fichas</Link>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-x-4 border-t border-foreground/20 pt-5">
            {[
              ["55", "productos con ficha"],
              ["6", "pasos en Arma tu plato"],
              ["1", "QR por mesa"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">{value}</span>
                  <span className="mt-1 block font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="relative">
            <div className="relative aspect-square overflow-hidden bg-photo sm:aspect-[5/5.4]">
              {HERO.map((item, itemIndex) => (
                <Image
                  key={item.product.slug}
                  src={productImage(item.product.slug)}
                  alt={`${item.product.name} de The Well Club`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  preload={itemIndex === 0}
                  className={cn("object-cover transition-opacity duration-700 ease-out", itemIndex === index ? "opacity-100" : "opacity-0")}
                />
              ))}

              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full sm:block" aria-hidden="true">
                {ANCHORS.slice(0, active.callouts.length).map((anchor, anchorIndex) => (
                  <g key={`${active.product.slug}-${anchorIndex}`} className="animate-in duration-700 fade-in" style={{ animationDelay: `${anchorIndex * 120}ms`, animationFillMode: "both" }}>
                    <line x1={anchor.from[0]} y1={anchor.from[1]} x2={anchor.to[0]} y2={anchor.to[1]} stroke="#0b0b0b" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <circle cx={anchor.to[0]} cy={anchor.to[1]} r="0.7" fill="#0b0b0b" />
                  </g>
                ))}
              </svg>

              {active.callouts.map((callout, calloutIndex) => (
                <div
                  key={`${active.product.slug}-${callout.title}`}
                  className="absolute hidden w-[24%] animate-in border-t border-foreground pt-1.5 duration-700 fade-in slide-in-from-bottom-1 sm:block"
                  style={{ ...ANCHORS[calloutIndex].label, animationDelay: `${calloutIndex * 120}ms`, animationFillMode: "both" }}
                >
                  <p className="font-mono text-[0.5625rem] leading-tight tracking-[0.1em] text-foreground/70 uppercase">{callout.title}</p>
                  <p className="mt-0.5 font-display text-[0.9375rem] leading-tight font-extrabold tracking-[-0.01em] uppercase">{callout.value}</p>
                </div>
              ))}

              <div className="absolute top-3 left-3 flex items-center gap-2 bg-background/85 px-2.5 py-1.5 font-mono text-[0.625rem] tracking-[0.1em] uppercase backdrop-blur sm:top-4 sm:left-4">
                <span className="tabular">
                  Ficha {String(index + 1).padStart(2, "0")}/{String(HERO.length).padStart(2, "0")}
                </span>
                <span className="text-muted-foreground">·</span>
                <span>{active.product.serving}</span>
              </div>
            </div>

            <div className="border-x border-b border-foreground bg-card p-3.5 sm:absolute sm:inset-x-4 sm:bottom-4 sm:border sm:bg-card/95 sm:p-4 sm:backdrop-blur">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-xl leading-none font-extrabold tracking-[-0.03em] uppercase sm:text-2xl">{active.product.name}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{active.product.benefit}</p>
                </div>
                <Link
                  href={`/carta/${active.product.slug}`}
                  className="grid size-9 shrink-0 place-items-center border border-foreground transition-colors hover:bg-foreground hover:text-background"
                  aria-label={`Ver la ficha de ${active.product.name}`}
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
              <dl className="mt-3 grid grid-cols-4 gap-2 border-t border-foreground/15 pt-3">
                {[
                  { label: "Kcal", value: active.summary.totals.kcal, kind: "whole" as const, unit: "" },
                  { label: "Proteína", value: active.summary.totals.protein, kind: "macro" as const, unit: "g" },
                  { label: "Carbs", value: active.summary.totals.carbs, kind: "macro" as const, unit: "g" },
                  { label: "Grasa", value: active.summary.totals.fat, kind: "macro" as const, unit: "g" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="eyebrow text-[0.5625rem] text-muted-foreground">{stat.label}</dt>
                    <dd className="font-display text-xl leading-tight font-extrabold tracking-[-0.04em] sm:text-2xl">
                      <AnimatedValue value={stat.value} kind={stat.kind} />
                      {stat.unit && <span className="ml-0.5 text-xs font-bold">{stat.unit}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
              <AllergenChips ids={active.summary.allergens.map((hit) => hit.id)} className="mt-3" max={5} />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label="Elige una bebida">
            {HERO.map((item, itemIndex) => (
              <button
                key={item.product.slug}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={item.product.name}
                onClick={() => setIndex(itemIndex)}
                className="group relative cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="relative block aspect-square overflow-hidden bg-photo">
                  <Image src={productImage(item.product.slug)} alt="" fill sizes="120px" className={cn("object-cover transition-opacity", itemIndex === index ? "opacity-100" : "opacity-55 group-hover:opacity-90")} />
                </span>
                <span className="mt-1.5 block h-0.5 overflow-hidden bg-foreground/15">
                  <span
                    key={`${index}-${paused}`}
                    className={cn("block h-full origin-left bg-foreground", itemIndex === index ? "w-full" : "w-0")}
                    style={
                      itemIndex === index && !paused && !reducedMotion
                        ? { animation: `hero-progress ${ROTATE_MS}ms linear both` }
                        : undefined
                    }
                  />
                </span>
                <span className="mt-1 block truncate font-mono text-[0.5625rem] tracking-[0.08em] uppercase">{item.product.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
