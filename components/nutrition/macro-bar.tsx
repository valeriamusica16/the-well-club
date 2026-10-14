import { macroEnergy, type Nutrients } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export const MACROS = [
  { key: "protein", label: "Proteína", short: "P", swatch: "bg-protein" },
  { key: "carbs", label: "Carbohidratos", short: "C", swatch: "bg-carbs" },
  { key: "fat", label: "Grasa", short: "G", swatch: "bg-fat" },
] as const;

export function MacroBar({ nutrients, className }: { nutrients: Nutrients; className?: string }) {
  const shares = macroEnergy(nutrients);
  return (
    <div
      className={cn("flex h-1.5 w-full gap-px overflow-hidden", className)}
      role="img"
      aria-label={`Energía: ${Math.round(shares.protein * 100)} % proteína, ${Math.round(shares.carbs * 100)} % carbohidratos, ${Math.round(shares.fat * 100)} % grasa`}
    >
      {MACROS.map((macro) => (
        <span
          key={macro.key}
          className={cn("h-full transition-[flex-grow] duration-500 ease-out-expo", macro.swatch)}
          style={{ flexGrow: Math.max(shares[macro.key], 0.0001), flexBasis: 0 }}
        />
      ))}
    </div>
  );
}

export function MacroLegend({ nutrients, className }: { nutrients: Nutrients; className?: string }) {
  const shares = macroEnergy(nutrients);
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.6875rem] text-muted-foreground uppercase", className)}>
      {MACROS.map((macro) => (
        <li key={macro.key} className="flex items-center gap-1.5">
          <span className={cn("size-2", macro.swatch)} aria-hidden="true" />
          {macro.label} <span className="tabular text-foreground">{Math.round(shares[macro.key] * 100)} %</span>
        </li>
      ))}
    </ul>
  );
}
