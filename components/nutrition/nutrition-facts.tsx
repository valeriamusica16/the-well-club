"use client";

import { AnimatedValue } from "@/components/nutrition/animated-value";
import { MacroBar, MacroLegend } from "@/components/nutrition/macro-bar";
import type { Summary } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function Row({ label, value, indent = false, strong = false }: { label: string; value: number; indent?: boolean; strong?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 border-b border-foreground/15 py-1.5 text-sm", indent && "pl-4 text-muted-foreground")}>
      <span className={cn(strong && "font-semibold text-foreground")}>{label}</span>
      <span className={cn("tabular", strong && "font-semibold")}>
        <AnimatedValue value={value} kind="macro" /> g
      </span>
    </div>
  );
}

export function NutritionFacts({ summary, serving, className }: { summary: Summary; serving: string; className?: string }) {
  const { totals } = summary;
  return (
    <section aria-label="Información nutricional" className={cn("border-2 border-foreground bg-card px-4 pt-3 pb-4 sm:px-5", className)}>
      <div className="flex items-baseline justify-between gap-3 border-b-[6px] border-foreground pb-2">
        <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] uppercase sm:text-xl">Información nutricional</h3>
        <span className="eyebrow text-muted-foreground">Estimada</span>
      </div>
      <p className="border-b border-foreground/15 py-2 text-sm">
        Porción: <span className="font-semibold">{serving}</span>
        <span className="text-muted-foreground"> · ≈ {Math.round(summary.grams)} g</span>
      </p>
      <div className="flex items-end justify-between border-b-[3px] border-foreground py-2">
        <span className="font-display text-base font-bold uppercase">Calorías</span>
        <AnimatedValue value={totals.kcal} className="font-display text-5xl leading-[0.85] font-extrabold tracking-[-0.045em]" />
      </div>
      <Row label="Proteína" value={totals.protein} strong />
      <Row label="Carbohidratos" value={totals.carbs} strong />
      <Row label="Fibra" value={totals.fiber} indent />
      <Row label="Azúcares totales" value={totals.sugars} indent />
      <Row label="Azúcares añadidos" value={totals.addedSugars} indent />
      <Row label="Grasa" value={totals.fat} strong />
      <div className="mt-4">
        <p className="eyebrow mb-2 text-muted-foreground">Energía por macro</p>
        <MacroBar nutrients={totals} className="h-2" />
        <MacroLegend nutrients={totals} className="mt-2" />
      </div>
    </section>
  );
}
