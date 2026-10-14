import { formatMacro, formatWhole } from "@/lib/format";
import type { Contribution, Summary } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const PROTEIN_TONES = ["bg-foreground", "bg-foreground/60", "bg-foreground/35", "bg-foreground/20"];

export function ProteinSources({ summary, className }: { summary: Summary; className?: string }) {
  const total = summary.totals.protein;
  if (total < 1) return null;
  const sorted = [...summary.contributions].filter((item) => item.nutrients.protein > 0.05).sort((a, b) => b.nutrients.protein - a.nutrients.protein);
  const top = sorted.slice(0, 3);
  const rest = sorted.slice(3).reduce((sum, item) => sum + item.nutrients.protein, 0);
  const segments = [
    ...top.map((item, index) => ({
      key: item.id,
      label: item.name,
      value: item.nutrients.protein,
      tone: item.id === "welldose" ? "bg-gold" : PROTEIN_TONES[index],
    })),
    ...(rest > 0.05 ? [{ key: "otros", label: "Otros ingredientes", value: rest, tone: PROTEIN_TONES[3] }] : []),
  ];
  return (
    <div className={className}>
      <div className="flex h-3 w-full gap-px" role="img" aria-label={`Proteína total ${formatMacro(total)} gramos`}>
        {segments.map((segment) => (
          <span key={segment.key} className={cn("h-full transition-[flex-grow] duration-500", segment.tone)} style={{ flexGrow: segment.value, flexBasis: 0 }} />
        ))}
      </div>
      <ul className="mt-3 grid gap-1.5 text-sm">
        {segments.map((segment) => (
          <li key={segment.key} className="flex items-baseline justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2">
              <span className={cn("size-2.5 shrink-0", segment.tone)} aria-hidden="true" />
              <span className="truncate">{segment.label}</span>
            </span>
            <span className="tabular shrink-0 font-medium">{formatMacro(segment.value)} g</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function IngredientTable({ contributions, className }: { contributions: Contribution[]; className?: string }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full min-w-[18rem] text-sm">
        <thead>
          <tr className="border-b border-foreground text-left font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase">
            <th className="py-2 pr-3 font-medium">Ingrediente</th>
            <th className="py-2 pr-3 text-right font-medium">Gramos</th>
            <th className="py-2 pr-3 text-right font-medium">Kcal</th>
            <th className="py-2 text-right font-medium">Proteína</th>
          </tr>
        </thead>
        <tbody>
          {contributions.map((item) => (
            <tr key={item.id} className="border-b border-foreground/10">
              <td className="py-2 pr-3">
                <span className="flex items-center gap-2.5">
                  <span className="size-3 shrink-0 rounded-full ring-1 ring-foreground/10" style={{ backgroundColor: item.color }} aria-hidden="true" />
                  <span>
                    {item.name}
                    {item.fromLabel && <span className="ml-1.5 font-mono text-[0.625rem] text-gold uppercase">etiqueta</span>}
                    {item.pending && (
                      <span className="ml-1 text-muted-foreground" title={item.pending}>
                        *
                      </span>
                    )}
                  </span>
                </span>
              </td>
              <td className="tabular py-2 pr-3 text-right text-muted-foreground">{formatWhole(item.grams)}</td>
              <td className="tabular py-2 pr-3 text-right text-muted-foreground">{formatWhole(item.nutrients.kcal)}</td>
              <td className="tabular py-2 text-right font-medium">{formatMacro(item.nutrients.protein)} g</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
