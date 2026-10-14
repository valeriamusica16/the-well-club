import type { Insight } from "@/lib/insights";
import { cn } from "@/lib/utils";

export function InsightList({ insights, className }: { insights: Insight[]; className?: string }) {
  if (!insights.length) return null;
  return (
    <ol className={cn("grid gap-px bg-foreground/15", className)}>
      {insights.map((insight, index) => (
        <li key={insight.id} className="grid grid-cols-[2rem_1fr] gap-3 bg-background py-3.5 pr-2">
          <span className="font-mono text-[0.6875rem] text-muted-foreground tabular">{String(index + 1).padStart(2, "0")}</span>
          <span>
            <span className="block font-display text-sm font-bold uppercase">{insight.label}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{insight.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
