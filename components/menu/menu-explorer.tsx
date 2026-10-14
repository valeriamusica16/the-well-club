"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import type { AllergenId } from "@/lib/allergens";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/catalog";
import { getIngredient } from "@/lib/ingredients";
import { nutritionFor } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const ENTRIES = PRODUCTS.map((product) => {
  const summary = nutritionFor(product);
  const ingredientNames = summary.contributions.map((contribution) => getIngredient(contribution.id).name).join(" ");
  return {
    product,
    summary,
    allergens: new Set<AllergenId>(summary.allergens.map((hit) => hit.id)),
    haystack: normalize(`${product.name} ${product.description} ${ingredientNames}`),
  };
});

const FILTERS = [
  { id: "proteina", label: "20 g+ proteína", test: (entry: (typeof ENTRIES)[number]) => entry.summary.totals.protein >= 20 },
  { id: "sin-leche", label: "Sin leche", test: (entry: (typeof ENTRIES)[number]) => !entry.allergens.has("leche") },
  { id: "sin-huevo", label: "Sin huevo", test: (entry: (typeof ENTRIES)[number]) => !entry.allergens.has("huevo") },
  { id: "sin-mani", label: "Sin maní", test: (entry: (typeof ENTRIES)[number]) => !entry.allergens.has("mani") },
  { id: "sin-frutos-secos", label: "Sin frutos secos", test: (entry: (typeof ENTRIES)[number]) => !entry.allergens.has("frutos-secos") },
  { id: "vegetariano", label: "Vegetariano", test: (entry: (typeof ENTRIES)[number]) => entry.summary.vegetarian },
] as const;

const SORTS = [
  { id: "carta", label: "Orden de la carta" },
  { id: "proteina", label: "Más proteína" },
  { id: "kcal", label: "Menos calorías" },
] as const;

const SHORT_LABELS: Record<CategoryId, string> = {
  drinks: "Drinks",
  entradas: "Entradas",
  brunch: "Brunch & Bowls",
  sandwiches: "Sandwiches",
  salads: "Salads",
  sweet: "Sweet side",
};

const PREVIEW_COUNT = 12;

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function MenuExplorer() {
  const [category, setCategory] = useState<CategoryId | "todo">("todo");
  const [filters, setFilters] = useState<string[]>([]);
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("carta");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean);
    const active = FILTERS.filter((filter) => filters.includes(filter.id));
    const matches = ENTRIES.filter(
      (entry) =>
        (category === "todo" || entry.product.category === category) &&
        active.every((filter) => filter.test(entry)) &&
        terms.every((term) => entry.haystack.includes(term)),
    );
    if (sort === "proteina") return [...matches].sort((a, b) => b.summary.totals.protein - a.summary.totals.protein);
    if (sort === "kcal") return [...matches].sort((a, b) => a.summary.totals.kcal - b.summary.totals.kcal);
    return matches;
  }, [category, filters, sort, deferredQuery]);

  const narrowed = category !== "todo" || filters.length > 0 || deferredQuery.trim() !== "" || sort !== "carta";
  const visible = expanded || narrowed ? results : results.slice(0, PREVIEW_COUNT);
  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((item) => [item.id, ENTRIES.filter((entry) => entry.product.category === item.id).length])),
    [],
  );

  const toggleFilter = (id: string) => setFilters((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  const reset = () => {
    setCategory("todo");
    setFilters([]);
    setQuery("");
    setSort("carta");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-foreground/15 pb-5">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Categorías de la carta">
          {[{ id: "todo" as const, label: "Todo", count: ENTRIES.length }, ...CATEGORIES.map((item) => ({ id: item.id, label: SHORT_LABELS[item.id], count: counts[item.id] }))].map(
            (item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={category === item.id}
                onClick={() => setCategory(item.id)}
                className={cn(
                  "flex h-10 shrink-0 cursor-pointer items-center gap-2 border px-4 font-display text-[0.8125rem] font-bold tracking-[0.02em] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  category === item.id ? "border-foreground bg-foreground text-background" : "border-foreground/20 hover:border-foreground",
                )}
              >
                {item.label}
                <span className={cn("font-mono text-[0.625rem] font-normal tabular", category === item.id ? "text-background/60" : "text-muted-foreground")}>{item.count}</span>
              </button>
            ),
          )}
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex h-11 shrink-0 items-center border border-foreground/25 bg-card focus-within:border-foreground lg:max-w-sm lg:flex-1">
            <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
            <span className="sr-only">Buscar por producto o ingrediente</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca matcha, salmón, cottage…"
              className="size-full bg-transparent pr-3 pl-10 text-sm outline-none placeholder:text-muted-foreground/70 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-2 grid size-7 cursor-pointer place-items-center text-muted-foreground hover:text-foreground" aria-label="Borrar búsqueda">
                <X className="size-4" />
              </button>
            )}
          </label>
          <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filtros">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={filters.includes(filter.id)}
                onClick={() => toggleFilter(filter.id)}
                className={cn(
                  "h-9 shrink-0 cursor-pointer border px-3 font-mono text-[0.6875rem] tracking-[0.06em] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  filters.includes(filter.id) ? "border-foreground bg-foreground text-background" : "border-foreground/20 hover:border-foreground",
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 lg:ml-auto">
            <span className="eyebrow text-muted-foreground">Ordenar</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as (typeof SORTS)[number]["id"])}
              className="h-9 cursor-pointer border border-foreground/25 bg-card px-2.5 text-sm outline-none focus-visible:border-foreground"
            >
              {SORTS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase" aria-live="polite">
          {results.length} {results.length === 1 ? "producto" : "productos"}
          {category !== "todo" && ` · ${CATEGORIES.find((item) => item.id === category)?.description}`}
        </p>
        {narrowed && (
          <button type="button" onClick={reset} className="shrink-0 cursor-pointer font-mono text-[0.6875rem] tracking-[0.08em] uppercase underline underline-offset-4">
            Limpiar
          </button>
        )}
      </div>

      {visible.length ? (
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((entry) => (
            <li key={entry.product.slug} className="flex">
              <ProductCard product={entry.product} summary={entry.summary} className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border border-dashed border-foreground/25 px-6 py-14 text-center">
          <p className="font-display text-xl font-extrabold uppercase">Nada con esa combinación</p>
          <p className="mt-2 text-sm text-muted-foreground">Prueba quitando un filtro o buscando otro ingrediente.</p>
          <Button variant="outline" className="mt-6" onClick={reset}>
            Ver toda la carta
          </Button>
        </div>
      )}

      {!narrowed && !expanded && results.length > PREVIEW_COUNT && (
        <div className="mt-10 flex justify-center">
          <Button size="lg" variant="outline" onClick={() => setExpanded(true)}>
            Ver los {results.length} productos
          </Button>
        </div>
      )}
    </div>
  );
}
