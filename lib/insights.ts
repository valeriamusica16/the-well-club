import type { Product } from "@/lib/catalog";
import { formatGrams, joinList } from "@/lib/format";
import type { Contribution, Nutrients, Summary } from "@/lib/nutrition";

export type Insight = { id: string; label: string; text: string };

const DAILY_FIBER = 25;
const LACTOSE_FREE_DAIRY = new Set(["welldose", "greekYogurt", "lactoseFreeMilk", "cilantroDressing", "truffleDressing"]);

function inSentence(name: string) {
  return name.charAt(1) === name.charAt(1).toLowerCase() ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}

function topSources(contributions: Contribution[], key: keyof Nutrients, { minShare = 0.15, limit = 3, exclude = [] as string[] } = {}) {
  const total = contributions.reduce((sum, contribution) => sum + contribution.nutrients[key], 0);
  if (total <= 0) return [];
  return contributions
    .filter((contribution) => !exclude.includes(contribution.id))
    .filter((contribution) => contribution.nutrients[key] / total >= minShare)
    .sort((a, b) => b.nutrients[key] - a.nutrients[key])
    .slice(0, limit)
    .map((contribution) => inSentence(contribution.name));
}

function round(value: number) {
  return Math.round(value);
}

function naturalSugarNote(totals: Nutrients, contributions: Contribution[]) {
  const natural = totals.sugars - totals.addedSugars;
  const sources = contributions
    .map((contribution) => ({ name: contribution.name, grams: contribution.nutrients.sugars - contribution.nutrients.addedSugars }))
    .filter((source) => source.grams >= 0.5)
    .sort((a, b) => b.grams - a.grams)
    .slice(0, 2)
    .map((source) => inSentence(source.name));
  if (natural < 1 || !sources.length) return "";
  return ` Los otros ${formatGrams(natural)} g son naturales, de ${joinList(sources)}.`;
}

export function productInsights(summary: Summary, product?: Pick<Product, "statedProtein">): Insight[] {
  const { totals, contributions } = summary;
  const notes: Insight[] = [];
  const otherProtein = totals.protein - summary.welldoseProtein;

  if (summary.welldoseProtein > 0 && otherProtein >= 2) {
    const stated = product?.statedProtein ? `La carta comunica ${product.statedProtein} g. ` : "";
    const others = topSources(contributions, "protein", { minShare: 0.04, limit: 2, exclude: ["welldose"] });
    notes.push({
      id: "proteina-total",
      label: "Proteína total",
      text: `${stated}En total son ≈ ${round(totals.protein)} g: ${round(summary.welldoseProtein)} g de la proteína Welldose y ${round(otherProtein)} g de ${joinList(others.length ? others : ["los demás ingredientes"])}.`,
    });
  } else if (totals.protein >= 20) {
    notes.push({
      id: "proteina",
      label: "Proteína",
      text: `≈ ${round(totals.protein)} g de proteína, sobre todo de ${joinList(topSources(contributions, "protein", { limit: 2 }))}. Ayuda a que la saciedad dure más.`,
    });
  }

  const lactoseFree = contributions.filter((contribution) => LACTOSE_FREE_DAIRY.has(contribution.id));
  if (lactoseFree.length) {
    const names = lactoseFree.slice(0, 2).map((contribution) => inSentence(contribution.name));
    notes.push({
      id: "sin-lactosa",
      label: "Sin lactosa no es sin leche",
      text: `${joinList(names).replace(/^./, (letter) => letter.toUpperCase())} ${names.length > 1 ? "son" : "es"} sin lactosa, pero ${names.length > 1 ? "contienen" : "contiene"} proteína de leche. Clave para quien tiene alergia a la leche, no solo intolerancia.`,
    });
  }

  if (totals.fiber >= 6) {
    notes.push({
      id: "fibra",
      label: "Fibra",
      text: `${formatGrams(totals.fiber)} g de fibra, cerca del ${round((totals.fiber / DAILY_FIBER) * 100)} % de lo sugerido al día, gracias a ${joinList(topSources(contributions, "fiber", { limit: 2 }))}.`,
    });
  }

  if (totals.addedSugars >= 2) {
    notes.push({
      id: "endulzantes",
      label: "Endulzantes",
      text: `Incluye ${formatGrams(totals.addedSugars)} g de azúcares añadidos, de ${joinList(topSources(contributions, "addedSugars", { minShare: 0.1 }))}.${naturalSugarNote(totals, contributions)}`,
    });
  } else if (totals.sugars >= 8) {
    notes.push({
      id: "azucares",
      label: "Azúcares",
      text: `Sus ${formatGrams(totals.sugars)} g de azúcares vienen de ${joinList(topSources(contributions, "sugars", { limit: 2 }))}. No lleva azúcar añadida.`,
    });
  }

  if (totals.fat >= 15) {
    notes.push({
      id: "grasas",
      label: "Grasas",
      text: `La grasa viene sobre todo de ${joinList(topSources(contributions, "fat", { limit: 3 }))}.`,
    });
  }

  return notes;
}
