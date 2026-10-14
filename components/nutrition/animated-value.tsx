"use client";

import { useAnimatedNumber } from "@/hooks/use-animated-number";
import { formatMacro, formatPrice, formatWhole } from "@/lib/format";
import { cn } from "@/lib/utils";

const FORMATTERS = {
  whole: (value: number) => formatWhole(value),
  macro: (value: number) => formatMacro(value),
  price: (value: number) => formatPrice(Math.round(value / 100) * 100),
} as const;

export function AnimatedValue({
  value,
  kind = "whole",
  className,
}: {
  value: number;
  kind?: keyof typeof FORMATTERS;
  className?: string;
}) {
  const animated = useAnimatedNumber(value);
  return <span className={cn("tabular", className)}>{FORMATTERS[kind](animated)}</span>;
}
