function groupThousands(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatPrice(value: number) {
  return `$\u00a0${groupThousands(value)}`;
}

export function formatPriceShort(value: number) {
  const thousands = Math.round(value / 100) / 10;
  return `$${thousands}k`;
}

export function roundTenth(value: number) {
  return Math.round(value * 10) / 10;
}

export function formatGrams(value: number) {
  return roundTenth(value).toString().replace(".", ",");
}

export function formatLabelGrams(value: number) {
  return roundTenth(value).toFixed(1).replace(".", ",");
}

export function formatWhole(value: number) {
  return groupThousands(value);
}

export function formatSigned(value: number, unit = "g") {
  const rounded = roundTenth(value);
  if (rounded === 0) return `±0 ${unit}`;
  const sign = rounded > 0 ? "+" : "−";
  return `${sign}${formatGrams(Math.abs(rounded))} ${unit}`;
}

export function formatMacro(value: number) {
  return value >= 10 ? Math.round(value).toString() : formatGrams(value);
}

export function formatPercent(share: number) {
  return `${Math.round(share * 100)} %`;
}

export function formatDelta(value: number, unit: string) {
  const rounded = unit === "kcal" ? Math.round(value) : roundTenth(value);
  if (rounded === 0) return `±0 ${unit}`;
  const magnitude = unit === "kcal" ? Math.abs(rounded).toString() : formatMacro(Math.abs(rounded));
  return `${rounded > 0 ? "+" : "−"}${magnitude} ${unit}`;
}

export function joinList(items: readonly string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}
