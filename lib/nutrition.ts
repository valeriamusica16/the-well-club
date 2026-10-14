import { ALLERGEN_ORDER, type AllergenId } from "@/lib/allergens";
import type { Option, OptionGroup, Product, RecipeItem } from "@/lib/catalog";
import { getIngredient, type IngredientId } from "@/lib/ingredients";

export type Nutrients = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugars: number;
  addedSugars: number;
};

export type Contribution = {
  id: IngredientId;
  name: string;
  color: string;
  grams: number;
  nutrients: Nutrients;
  pending?: string;
  fromLabel: boolean;
};

export type AllergenSource = { name: string; note?: string };

export type AllergenHit = { id: AllergenId; sources: AllergenSource[] };

export type Summary = {
  totals: Nutrients;
  grams: number;
  contributions: Contribution[];
  allergens: AllergenHit[];
  traces: AllergenHit[];
  pending: { name: string; note: string }[];
  welldoseProtein: number;
  vegetarian: boolean;
};

export type Selection = Record<string, string[]>;

const NON_VEGETARIAN = new Set<IngredientId>(["chicken", "salmon", "turkey", "roastBeef"]);

export const ZERO: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugars: 0, addedSugars: 0 };

function addNutrients(a: Nutrients, b: Nutrients): Nutrients {
  return {
    kcal: a.kcal + b.kcal,
    protein: a.protein + b.protein,
    carbs: a.carbs + b.carbs,
    fat: a.fat + b.fat,
    fiber: a.fiber + b.fiber,
    sugars: a.sugars + b.sugars,
    addedSugars: a.addedSugars + b.addedSugars,
  };
}

function mergeItems(items: RecipeItem[]) {
  const grams = new Map<IngredientId, number>();
  for (const item of items) grams.set(item.id, (grams.get(item.id) ?? 0) + item.g);
  return [...grams.entries()].map(([id, g]) => ({ id, g }));
}

function collectAllergens(contributions: Contribution[], pick: (id: IngredientId) => readonly AllergenId[] | undefined) {
  const hits = new Map<AllergenId, AllergenSource[]>();
  for (const contribution of contributions) {
    const notes = getIngredient(contribution.id).allergenNotes;
    for (const allergen of pick(contribution.id) ?? []) {
      const sources = hits.get(allergen) ?? [];
      if (!sources.some((source) => source.name === contribution.name)) {
        sources.push({ name: contribution.name, note: notes?.[allergen] });
      }
      hits.set(allergen, sources);
    }
  }
  return ALLERGEN_ORDER.filter((id) => hits.has(id)).map((id) => ({ id, sources: hits.get(id)! }));
}

export function summarize(items: RecipeItem[]): Summary {
  const contributions: Contribution[] = mergeItems(items)
    .filter((item) => item.g > 0)
    .map(({ id, g }) => {
      const ingredient = getIngredient(id);
      const [kcal, protein, carbs, fat, fiber, sugars] = ingredient.per100.map((value) => (value * g) / 100);
      return {
        id,
        name: ingredient.name,
        color: ingredient.color,
        grams: g,
        nutrients: { kcal, protein, carbs, fat, fiber, sugars, addedSugars: ingredient.addedSugar ? sugars : 0 },
        pending: ingredient.pending,
        fromLabel: ingredient.source === "etiqueta",
      };
    })
    .sort((a, b) => b.grams - a.grams);

  const totals = contributions.reduce((sum, contribution) => addNutrients(sum, contribution.nutrients), ZERO);
  const allergens = collectAllergens(contributions, (id) => getIngredient(id).allergens);
  const allergenIds = new Set(allergens.map((hit) => hit.id));
  const traces = collectAllergens(contributions, (id) => getIngredient(id).traces).filter((hit) => !allergenIds.has(hit.id));

  return {
    totals,
    grams: contributions.reduce((sum, contribution) => sum + contribution.grams, 0),
    contributions,
    allergens,
    traces,
    pending: contributions.filter((contribution) => contribution.pending).map((contribution) => ({ name: contribution.name, note: contribution.pending! })),
    welldoseProtein: contributions.find((contribution) => contribution.id === "welldose")?.nutrients.protein ?? 0,
    vegetarian: contributions.every((contribution) => !NON_VEGETARIAN.has(contribution.id)),
  };
}

export function macroEnergy(nutrients: Nutrients) {
  const protein = nutrients.protein * 4;
  const carbs = nutrients.carbs * 4;
  const fat = nutrients.fat * 9;
  const total = protein + carbs + fat || 1;
  return { protein: protein / total, carbs: carbs / total, fat: fat / total };
}

export function defaultSelection(groups: OptionGroup[] = []): Selection {
  return Object.fromEntries(
    groups.map((group) => [group.id, group.defaults ?? (group.min > 0 ? [group.options[0].id] : [])]),
  );
}

export function selectedOptions(groups: OptionGroup[] = [], selection: Selection) {
  return groups.flatMap((group) =>
    (selection[group.id] ?? [])
      .map((optionId) => group.options.find((option) => option.id === optionId))
      .filter((option): option is Option => Boolean(option))
      .map((option) => ({ group, option })),
  );
}

export function recipeFor(product: Pick<Product, "base" | "groups">, selection: Selection): RecipeItem[] {
  return [...product.base, ...selectedOptions(product.groups, selection).flatMap(({ option }) => option.items ?? [])];
}

export function priceFor(product: Pick<Product, "price" | "groups">, selection: Selection) {
  return product.price + selectedOptions(product.groups, selection).reduce((sum, { option }) => sum + (option.price ?? 0), 0);
}

export function nutritionFor(product: Product, selection: Selection = defaultSelection(product.groups)) {
  return summarize(recipeFor(product, selection));
}

export function toggleOption(group: OptionGroup, current: string[], optionId: string) {
  const selected = current.includes(optionId);
  if (group.max === 1) {
    if (selected) return group.min === 0 ? [] : current;
    return [optionId];
  }
  if (selected) return current.length > group.min ? current.filter((id) => id !== optionId) : current;
  if (current.length < group.max) return [...current, optionId];
  return [...current.slice(1), optionId];
}

export function encodeSelection(groups: OptionGroup[], selection: Selection) {
  return groups.map((group) => (selection[group.id]?.length ? selection[group.id].join("_") : "0")).join(".");
}

export function decodeSelection(groups: OptionGroup[], encoded: string): Selection | null {
  const parts = encoded.split(".");
  if (parts.length !== groups.length) return null;
  const selection: Selection = {};
  for (const [index, group] of groups.entries()) {
    const ids = parts[index] === "0" ? [] : parts[index].split("_");
    const valid = ids.every((id) => group.options.some((option) => option.id === id));
    if (!valid || ids.length < group.min || ids.length > group.max || new Set(ids).size !== ids.length) return null;
    selection[group.id] = ids;
  }
  return selection;
}

export function isComplete(groups: OptionGroup[], selection: Selection) {
  return groups.every((group) => (selection[group.id]?.length ?? 0) >= group.min);
}

export function optionDelta(product: Pick<Product, "base" | "groups">, selection: Selection, group: OptionGroup, optionId: string) {
  const base = summarize(recipeFor(product, selection)).totals;
  const next = summarize(recipeFor(product, { ...selection, [group.id]: toggleOption(group, selection[group.id] ?? [], optionId) })).totals;
  return { kcal: next.kcal - base.kcal, protein: next.protein - base.protein };
}

export function optionNutrients(option: Option) {
  return summarize(option.items ?? []).totals;
}
