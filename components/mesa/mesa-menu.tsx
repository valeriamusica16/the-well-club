"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { AllergenList } from "@/components/nutrition/allergens";
import { AnimatedValue } from "@/components/nutrition/animated-value";
import { MacroBar, MacroLegend } from "@/components/nutrition/macro-bar";
import { OptionGroups } from "@/components/product/option-groups";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { ALLERGENS, type AllergenId } from "@/lib/allergens";
import { CATEGORIES, getProduct, PRODUCTS, productImage, type CategoryId, type Product } from "@/lib/catalog";
import { formatMacro, formatPrice, formatWhole } from "@/lib/format";
import { getIngredient } from "@/lib/ingredients";
import { defaultSelection, nutritionFor, priceFor, type Selection } from "@/lib/nutrition";
import { menuLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const ENTRIES = PRODUCTS.map((product) => {
  const summary = nutritionFor(product);
  return {
    product,
    summary,
    allergens: new Set<AllergenId>(summary.allergens.map((hit) => hit.id)),
    haystack: normalize(`${product.name} ${product.description} ${summary.contributions.map((item) => getIngredient(item.id).name).join(" ")}`),
  };
});

type Entry = (typeof ENTRIES)[number];

const FILTERS: { id: string; label: string; test: (entry: Entry) => boolean }[] = [
  { id: "proteina", label: "20 g+ proteína", test: (entry) => entry.summary.totals.protein >= 20 },
  { id: "sin-leche", label: "Sin leche", test: (entry) => !entry.allergens.has("leche") },
  { id: "sin-huevo", label: "Sin huevo", test: (entry) => !entry.allergens.has("huevo") },
  { id: "sin-mani", label: "Sin maní", test: (entry) => !entry.allergens.has("mani") },
  { id: "sin-frutos-secos", label: "Sin frutos secos", test: (entry) => !entry.allergens.has("frutos-secos") },
  { id: "vegetariano", label: "Vegetariano", test: (entry) => entry.summary.vegetarian },
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-8 shrink-0 cursor-pointer border px-3 font-mono text-[0.625rem] tracking-[0.08em] whitespace-nowrap uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "border-foreground bg-foreground text-background" : "border-foreground/20 bg-card",
      )}
    >
      {children}
    </button>
  );
}

function ProductSheet({ product, open, onClose }: { product: Product | null; open: boolean; onClose: () => void }) {
  const [selections, setSelections] = useState<Record<string, Selection>>({});
  const selection = useMemo<Selection>(() => (product ? (selections[product.slug] ?? defaultSelection(product.groups)) : {}), [product, selections]);
  const summary = useMemo(() => (product ? nutritionFor(product, selection) : null), [product, selection]);

  return (
    <Sheet open={open && Boolean(product)} onOpenChange={(next) => !next && onClose()}>
      <SheetContent
        side="bottom"
        className="rounded-none p-0"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
      >
        {product && summary && (
          <div className="overflow-y-auto overscroll-contain">
            <div className="relative aspect-[16/10] bg-photo">
              <Image src={productImage(product.slug)} alt={product.name} fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" />
            </div>
            <div className="px-5 pt-5 pb-8">
              <SheetTitle className="font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">{product.name}</SheetTitle>
              <SheetDescription className="mt-2 leading-relaxed">{product.description}</SheetDescription>

              <div className="mt-5 grid grid-cols-4 gap-3 border-t-2 border-foreground pt-3">
                {[
                  { label: "Kcal", value: summary.totals.kcal, kind: "whole" as const, unit: "" },
                  { label: "Proteína", value: summary.totals.protein, kind: "macro" as const, unit: "g" },
                  { label: "Carbs", value: summary.totals.carbs, kind: "macro" as const, unit: "g" },
                  { label: "Grasa", value: summary.totals.fat, kind: "macro" as const, unit: "g" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="eyebrow text-[0.5625rem] text-muted-foreground">{stat.label}</p>
                    <p className="mt-0.5 font-display text-2xl leading-none font-extrabold tracking-[-0.04em]">
                      <AnimatedValue value={stat.value} kind={stat.kind} />
                      {stat.unit && <span className="ml-0.5 text-xs">{stat.unit}</span>}
                    </p>
                  </div>
                ))}
              </div>
              <MacroBar nutrients={summary.totals} className="mt-4 h-2" />
              <MacroLegend nutrients={summary.totals} className="mt-2" />

              {product.groups && product.groups.length > 0 && (
                <OptionGroups
                  className="mt-8"
                  groups={product.groups}
                  selection={selection}
                  onChange={(groupId, next) => setSelections((current) => ({ ...current, [product.slug]: { ...selection, [groupId]: next } }))}
                />
              )}

              <p className="mt-8 eyebrow text-muted-foreground">Alérgenos, con su origen</p>
              <AllergenList summary={summary} className="mt-2" />

              <div className="mt-8 grid grid-cols-2 gap-2">
                <Button asChild>
                  <a href={menuLink(product.slug)} target="_blank" rel="noreferrer">
                    Pedir · {formatPrice(priceFor(product, selection))}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/carta/${product.slug}`}>
                    Ficha completa
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function MesaMenu() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "todo">("todo");
  const [filters, setFilters] = useState<string[]>([]);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const grouped = useMemo(() => {
    const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean);
    const active = FILTERS.filter((filter) => filters.includes(filter.id));
    const matches = ENTRIES.filter(
      (entry) =>
        (category === "todo" || entry.product.category === category) &&
        active.every((filter) => filter.test(entry)) &&
        terms.every((term) => entry.haystack.includes(term)),
    );
    return CATEGORIES.map((item) => ({ category: item, entries: matches.filter((entry) => entry.product.category === item.id) })).filter(
      (group) => group.entries.length > 0,
    );
  }, [deferredQuery, category, filters]);

  const total = grouped.reduce((sum, group) => sum + group.entries.length, 0);
  const activeProduct = activeSlug ? (getProduct(activeSlug) ?? null) : null;
  const openSheet = (slug: string) => {
    setActiveSlug(slug);
    setSheetOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <header className="sticky top-0 z-30 border-b border-foreground/12 bg-background/92 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="text-[0.9375rem]" aria-label="The Well Club">
            <Wordmark withCompany={false} />
          </Link>
          <span className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">Modo mesa</span>
        </div>
        <div className="px-4 pb-3">
          <label className="relative flex h-11 items-center border border-foreground/25 bg-card focus-within:border-foreground">
            <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
            <span className="sr-only">Buscar</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca un producto o ingrediente"
              className="size-full bg-transparent pr-10 pl-10 text-base outline-none placeholder:text-muted-foreground/70 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-2 grid size-8 cursor-pointer place-items-center text-muted-foreground" aria-label="Borrar búsqueda">
                <X className="size-4" />
              </button>
            )}
          </label>
          <div className="-mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4 scrollbar-none" aria-label="Categorías">
            <Chip active={category === "todo"} onClick={() => setCategory("todo")}>
              Todo
            </Chip>
            {CATEGORIES.map((item) => (
              <Chip key={item.id} active={category === item.id} onClick={() => setCategory(category === item.id ? "todo" : item.id)}>
                {item.label}
              </Chip>
            ))}
          </div>
          <div className="-mx-4 mt-1.5 flex gap-1.5 overflow-x-auto px-4 scrollbar-none" aria-label="Filtros">
            {FILTERS.map((filter) => (
              <Chip
                key={filter.id}
                active={filters.includes(filter.id)}
                onClick={() => setFilters((current) => (current.includes(filter.id) ? current.filter((item) => item !== filter.id) : [...current, filter.id]))}
              >
                {filter.label}
              </Chip>
            ))}
          </div>
        </div>
      </header>

      <div className="px-4 pt-6">
        <h1 className="font-display text-[2.75rem] leading-[0.85] font-extrabold tracking-[-0.05em] uppercase">
          Hola<span className="italic">_</span>
        </h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
          Elige con calma: cada producto tiene su ficha con proteína, calorías, ingredientes y alérgenos. Pides como siempre.
        </p>

        <Link href="/arma-tu-plato" className="theme-ink mt-6 flex items-center gap-4 p-3 pr-4">
          <span className="relative size-16 shrink-0 overflow-hidden bg-photo">
            <Image src={productImage("arma-tu-plato")} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg leading-none font-extrabold tracking-[-0.02em] uppercase">Arma tu plato</span>
            <span className="mt-1 block text-[0.8125rem] leading-snug text-muted-foreground">Elige paso a paso y mira tus macros en vivo</span>
          </span>
          <ArrowRight className="size-5 shrink-0" />
        </Link>
      </div>

      <div className="px-4 pt-8 pb-10">
        <p className="font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase" aria-live="polite">
          {total} {total === 1 ? "producto" : "productos"}
        </p>
        {grouped.map((group) => (
          <section key={group.category.id} aria-label={group.category.label} className="mt-6">
            <h2 className="border-b-2 border-foreground pb-1.5 font-display text-sm font-extrabold tracking-[0.02em] uppercase">{group.category.label}</h2>
            <ul className="divide-y divide-foreground/10">
              {group.entries.map((entry) => (
                <li key={entry.product.slug}>
                  <button
                    type="button"
                    onClick={() => openSheet(entry.product.slug)}
                    className="flex w-full cursor-pointer items-center gap-3 py-3 text-left outline-none focus-visible:bg-card"
                  >
                    <span className="relative size-16 shrink-0 overflow-hidden bg-photo">
                      <Image src={productImage(entry.product.slug)} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[0.9375rem] font-bold tracking-[-0.005em] uppercase">{entry.product.name}</span>
                      <span className="mt-0.5 block font-mono text-[0.6875rem] tabular">
                        <span className="font-semibold">{formatMacro(entry.summary.totals.protein)} g</span> proteína · {formatWhole(entry.summary.totals.kcal)} kcal
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                        {entry.summary.allergens.length
                          ? entry.summary.allergens.map((hit) => ALLERGENS[hit.id].label).join(" · ")
                          : "Sin alérgenos principales"}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular">{formatPrice(entry.product.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {total === 0 && (
          <div className="mt-6 border border-dashed border-foreground/25 px-5 py-10 text-center">
            <p className="font-display text-lg font-extrabold uppercase">Nada con esa combinación</p>
            <p className="mt-1 text-sm text-muted-foreground">Prueba quitando un filtro.</p>
          </div>
        )}
      </div>

      <footer className="border-t border-foreground/12 px-4 py-6 text-xs leading-relaxed text-muted-foreground">
        Valores estimados a partir de la carta y tablas de referencia; la proteína Welldose, según su etiqueta. Si tienes una alergia severa, confírmalo con el
        equipo.{" "}
        <Link href="/" className="text-foreground underline underline-offset-2">
          Sobre esta muestra
        </Link>
      </footer>

      <ProductSheet product={activeProduct} open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </div>
  );
}
