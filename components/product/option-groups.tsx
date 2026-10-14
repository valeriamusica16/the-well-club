"use client";

import { Check } from "lucide-react";

import type { Option, OptionGroup } from "@/lib/catalog";
import { formatMacro, formatPrice, formatWhole } from "@/lib/format";
import { getIngredient } from "@/lib/ingredients";
import { optionNutrients, toggleOption, type Selection } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function swatchFor(option: Option) {
  const first = option.items?.[0];
  return first ? getIngredient(first.id).color : undefined;
}

function groupRule(group: OptionGroup) {
  if (group.max === 1) return group.min === 0 ? "Opcional" : "Elige 1";
  return group.min === 0 ? `Hasta ${group.max}` : `${group.min} a ${group.max}`;
}

function OptionButton({
  group,
  option,
  selected,
  variant,
  onToggle,
}: {
  group: OptionGroup;
  option: Option;
  selected: boolean;
  variant: "list" | "tiles";
  onToggle: () => void;
}) {
  const nutrients = optionNutrients(option);
  const swatch = swatchFor(option);
  const hasNutrition = Boolean(option.items?.length);
  return (
    <button
      type="button"
      role={group.max === 1 ? "radio" : "checkbox"}
      aria-checked={selected}
      onClick={onToggle}
      className={cn(
        "group/option relative flex w-full cursor-pointer items-center gap-3 border text-left transition-[background-color,border-color,box-shadow] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        variant === "tiles" ? "min-h-[4.5rem] px-3 py-3" : "min-h-14 px-3.5 py-2.5",
        selected
          ? "border-foreground bg-card shadow-[inset_0_0_0_1px_var(--foreground)]"
          : "border-foreground/15 bg-card/40 hover:border-foreground/45 hover:bg-card",
      )}
    >
      {variant === "tiles" && swatch ? (
        <span className="relative grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-foreground/10" style={{ backgroundColor: swatch }}>
          <span className="speckle absolute inset-0 rounded-full opacity-25 mix-blend-multiply" aria-hidden="true" />
          {selected && (
            <span className="relative grid size-5 place-items-center rounded-full bg-foreground text-background">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
        </span>
      ) : (
        <span
          className={cn(
            "grid size-4.5 shrink-0 place-items-center border transition-colors",
            group.max === 1 ? "rounded-full" : "",
            selected ? "border-foreground bg-foreground text-background" : "border-foreground/35",
          )}
          aria-hidden="true"
        >
          {selected && <Check className="size-3" strokeWidth={3} />}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug font-medium">{option.label}</span>
        {option.detail && <span className="mt-0.5 block text-xs text-muted-foreground">{option.detail}</span>}
      </span>
      <span className="shrink-0 text-right font-mono text-[0.6875rem] leading-tight tabular">
        {option.price ? <span className="block">+{formatPrice(option.price)}</span> : null}
        {hasNutrition && (
          <span className="block text-muted-foreground">
            {formatMacro(nutrients.protein)} g P · {formatWhole(nutrients.kcal)} kcal
          </span>
        )}
      </span>
    </button>
  );
}

export function OptionGroups({
  groups,
  selection,
  onChange,
  variant = "list",
  numbered = false,
  className,
}: {
  groups: OptionGroup[];
  selection: Selection;
  onChange: (groupId: string, next: string[]) => void;
  variant?: "list" | "tiles";
  numbered?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-7", className)}>
      {groups.map((group, index) => {
        const current = selection[group.id] ?? [];
        return (
          <fieldset key={group.id} className="min-w-0">
            <legend className="mb-3 flex w-full items-baseline justify-between gap-3 border-b border-foreground pb-2">
              <span className="flex items-baseline gap-3">
                {numbered && <span className="font-mono text-[0.6875rem] text-muted-foreground tabular">{String(index + 1).padStart(2, "0")}</span>}
                <span className="font-display text-base font-extrabold tracking-[-0.01em] uppercase">{group.label}</span>
              </span>
              <span className="font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase">
                {group.max > 1 ? `${current.length}/${group.max} · ` : ""}
                {groupRule(group)}
              </span>
            </legend>
            <div
              role={group.max === 1 ? "radiogroup" : "group"}
              aria-label={group.label}
              className={cn("grid gap-2", variant === "tiles" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1")}
            >
              {group.options.map((option) => (
                <OptionButton
                  key={option.id}
                  group={group}
                  option={option}
                  variant={variant}
                  selected={current.includes(option.id)}
                  onToggle={() => onChange(group.id, toggleOption(group, current, option.id))}
                />
              ))}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
