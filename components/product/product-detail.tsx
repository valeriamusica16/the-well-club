"use client";

import { useId, useMemo, useState } from "react";
import { ArrowUpRight, Link2 } from "lucide-react";

import { AllergenList } from "@/components/nutrition/allergens";
import { AnimatedValue } from "@/components/nutrition/animated-value";
import { IngredientTable, ProteinSources } from "@/components/nutrition/breakdown";
import { InsightList } from "@/components/nutrition/insight-list";
import { NutritionFacts } from "@/components/nutrition/nutrition-facts";
import { OptionGroups } from "@/components/product/option-groups";
import { ProductPhoto } from "@/components/product/product-photo";
import { Button } from "@/components/ui/button";
import { useOrigin } from "@/hooks/use-browser";
import { categoryOf, type Product } from "@/lib/catalog";
import { copyLink } from "@/lib/clipboard";
import { productInsights } from "@/lib/insights";
import { defaultSelection, nutritionFor, priceFor, type Selection } from "@/lib/nutrition";
import { menuLink } from "@/lib/site";

function Stat({ label, value, unit, kind = "macro" }: { label: string; value: number; unit?: string; kind?: "macro" | "whole" }) {
  return (
    <div className="border-t-2 border-foreground pt-2">
      <p className="eyebrow text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.045em] sm:text-[2.125rem]">
        <AnimatedValue value={value} kind={kind} />
        {unit && <span className="ml-0.5 text-base font-bold tracking-normal sm:text-lg">{unit}</span>}
      </p>
    </div>
  );
}

function servingLabel(product: Product, selection: Selection) {
  const temperature = selection.temperatura?.[0];
  if (temperature) return temperature.startsWith("hot") ? "1 bebida caliente" : "1 bebida de 16 oz";
  if (product.serving === "16 oz") return "1 bebida de 16 oz";
  if (product.serving === "Para compartir") return "1 plato para compartir";
  return "1 porción";
}

export function ProductDetail({ product }: { product: Product }) {
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(product.groups));
  const summary = useMemo(() => nutritionFor(product, selection), [product, selection]);
  const price = priceFor(product, selection);
  const statedMatches = product.statedProtein !== undefined && Math.abs(summary.welldoseProtein - product.statedProtein) < 0.6;
  const insights = productInsights(summary, statedMatches ? product : undefined);
  const origin = useOrigin();
  const category = categoryOf(product);
  const headingId = useId();

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 xl:col-span-7">
          <div className="lg:sticky lg:top-24">
            <ProductPhoto slug={product.slug} name={product.name} sizes="(min-width: 1024px) 50vw, 100vw" preload />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase">
              <span>Foto: carta The Well Club</span>
              <span>Valores estimados · por validar con receta</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-5">
          <p className="eyebrow text-muted-foreground">
            {category.label} · {product.serving}
          </p>
          <h1 className="mt-3 font-display text-[2.75rem] leading-[0.88] font-extrabold tracking-[-0.045em] text-balance uppercase sm:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-prose text-[0.9375rem] leading-relaxed text-muted-foreground">{product.description}</p>
          {product.benefit && <p className="mt-3 font-display text-lg font-bold tracking-[-0.01em] italic">{product.benefit}</p>}

          <div className="mt-6 flex items-baseline justify-between gap-4 border-y border-foreground/15 py-3">
            <span className="eyebrow text-muted-foreground">Precio en carta</span>
            <AnimatedValue value={price} kind="price" className="font-display text-2xl font-extrabold tracking-[-0.03em]" />
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3">
            <Stat label="Proteína" value={summary.totals.protein} unit="g" />
            <Stat label="Kcal" value={summary.totals.kcal} kind="whole" />
            <Stat label="Carbs" value={summary.totals.carbs} unit="g" />
            <Stat label="Grasa" value={summary.totals.fat} unit="g" />
          </div>

          {product.groups && product.groups.length > 0 && (
            <div className="mt-9">
              <p className="eyebrow mb-4 text-muted-foreground">Personalízalo · la ficha se recalcula</p>
              <OptionGroups groups={product.groups} selection={selection} onChange={(groupId, next) => setSelection((current) => ({ ...current, [groupId]: next }))} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-2">
            <Button asChild size="lg" className="flex-1 sm:flex-none">
              <a href={menuLink(product.slug)} target="_blank" rel="noreferrer">
                Pedir en la carta
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 sm:flex-none"
              onClick={() => copyLink(`${origin}/carta/${product.slug}`)}
              disabled={!origin}
            >
              <Link2 />
              Copiar enlace
            </Button>
          </div>

          <NutritionFacts summary={summary} serving={servingLabel(product, selection)} className="mt-10" />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 border-t-2 border-foreground pt-10 lg:grid-cols-3 lg:gap-10">
        <section aria-labelledby={`${headingId}-alergenos`}>
          <h2 id={`${headingId}-alergenos`} className="font-display text-2xl font-extrabold tracking-[-0.03em] uppercase">
            Alérgenos
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">Calculados desde cada ingrediente, con su origen.</p>
          <AllergenList summary={summary} />
        </section>

        <section aria-labelledby={`${headingId}-notas`}>
          <h2 id={`${headingId}-notas`} className="font-display text-2xl font-extrabold tracking-[-0.03em] uppercase">
            Notas de nutricionista
          </h2>
          <p className="mt-1 mb-2 text-sm text-muted-foreground">Contexto para elegir, no reglas.</p>
          {insights.length ? (
            <InsightList insights={insights} />
          ) : (
            <p className="text-sm text-muted-foreground">Un acompañante ligero: perfecto junto a cualquier plato de la carta.</p>
          )}
        </section>

        <section aria-labelledby={`${headingId}-ingredientes`}>
          <h2 id={`${headingId}-ingredientes`} className="font-display text-2xl font-extrabold tracking-[-0.03em] uppercase">
            De dónde viene
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">La proteína por ingrediente y la receta en gramos.</p>
          <ProteinSources summary={summary} />
          <IngredientTable contributions={summary.contributions} className="mt-8" />
          {summary.pending.length > 0 && (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              * {summary.pending[0].note}
              {summary.pending.length > 1 ? ` y ${summary.pending.length - 1} ingrediente${summary.pending.length > 2 ? "s" : ""} más por confirmar.` : "."}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
