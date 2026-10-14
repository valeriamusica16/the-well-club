import { cartaTags } from "@/lib/carta-tags";
import { PRODUCTS, type Product } from "@/lib/catalog";
import { nutritionFor, type Summary } from "@/lib/nutrition";

type Entry = { product: Product; summary: Summary };

const ENTRIES: Entry[] = PRODUCTS.map((product) => ({ product, summary: nutritionFor(product) }));

function usesWelldose(entry: Entry) {
  return entry.summary.contributions.some((item) => item.id === "welldose");
}

const COMMUNICATED = 20;
const communicated = ENTRIES.filter((entry) => entry.product.statedProtein === COMMUNICATED);

export const STATED_PROTEIN = {
  grams: COMMUNICATED,
  count: communicated.length,
  averageExtra: communicated.reduce((sum, entry) => sum + entry.summary.totals.protein - COMMUNICATED, 0) / communicated.length,
  top: [...communicated].sort((a, b) => b.summary.totals.protein - a.summary.totals.protein).slice(0, 3),
};

const withWelldose = ENTRIES.filter(usesWelldose);

export const WELLDOSE_TAGS = {
  count: withWelldose.length,
  missingDairyAndEgg: withWelldose.filter((entry) => {
    const tags = cartaTags(entry.product.slug);
    return !tags.includes("dairy") && !tags.includes("egg");
  }).length,
  taggedCeliac: withWelldose.filter((entry) => cartaTags(entry.product.slug).includes("celiacos")).length,
};

export const SUGARFREE_WITH_ADDED = ENTRIES.filter(
  (entry) => cartaTags(entry.product.slug).includes("sugarfree") && entry.summary.totals.addedSugars >= 1,
);

export function entryFor(slug: string) {
  return ENTRIES.find((entry) => entry.product.slug === slug);
}
