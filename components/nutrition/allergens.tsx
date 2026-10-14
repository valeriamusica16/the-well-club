import { ALLERGENS, type AllergenId } from "@/lib/allergens";
import { joinList } from "@/lib/format";
import type { AllergenSource, Summary } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function describe(source: AllergenSource) {
  return source.note ? `${source.name} (${source.note})` : source.name;
}

export function AllergenList({ summary, className }: { summary: Pick<Summary, "allergens" | "traces">; className?: string }) {
  if (!summary.allergens.length && !summary.traces.length) {
    return <p className={cn("text-sm text-muted-foreground", className)}>Sus ingredientes no incluyen alérgenos principales.</p>;
  }
  return (
    <div className={className}>
      {summary.allergens.length > 0 && (
        <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
          {summary.allergens.map((hit) => (
            <li key={hit.id} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5 sm:grid-cols-[8rem_1fr]">
              <span className="font-display text-sm font-bold uppercase">{ALLERGENS[hit.id].label}</span>
              <span className="text-sm text-muted-foreground">{hit.sources.map(describe).join(" · ")}</span>
            </li>
          ))}
        </ul>
      )}
      {summary.traces.length > 0 && (
        <p className="mt-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Puede contener trazas de </span>
          {joinList(summary.traces.map((hit) => ALLERGENS[hit.id].label.toLowerCase()))}, según{" "}
          {joinList([...new Set(summary.traces.flatMap((hit) => hit.sources.map((source) => source.name)))])}.
        </p>
      )}
    </div>
  );
}

export function AllergenChips({
  ids,
  className,
  max = 4,
}: {
  ids: AllergenId[];
  className?: string;
  max?: number;
}) {
  if (!ids.length) {
    return <p className={cn("font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase", className)}>Sin alérgenos principales</p>;
  }
  const visible = ids.slice(0, max);
  const rest = ids.length - visible.length;
  return (
    <ul className={cn("flex flex-wrap gap-1", className)} aria-label="Alérgenos">
      {visible.map((id) => (
        <li key={id} className="border border-foreground/20 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.06em] uppercase">
          {ALLERGENS[id].label}
        </li>
      ))}
      {rest > 0 && <li className="px-1 py-0.5 font-mono text-[0.625rem] leading-none text-muted-foreground">+{rest}</li>}
    </ul>
  );
}
