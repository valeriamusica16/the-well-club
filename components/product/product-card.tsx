import Link from "next/link";

import { AllergenChips } from "@/components/nutrition/allergens";
import { MacroBar } from "@/components/nutrition/macro-bar";
import { ProductPhoto } from "@/components/product/product-photo";
import type { Product } from "@/lib/catalog";
import { formatMacro, formatPrice, formatWhole } from "@/lib/format";
import { nutritionFor, type Summary } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  summary = nutritionFor(product),
  className,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw",
}: {
  product: Product;
  summary?: Summary;
  className?: string;
  sizes?: string;
}) {
  const { totals } = summary;
  return (
    <Link
      href={`/carta/${product.slug}`}
      className={cn("group flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)}
    >
      <ProductPhoto
        slug={product.slug}
        name={product.name}
        sizes={sizes}
        imageClassName="transition-transform duration-700 ease-out-expo group-hover:scale-[1.045]"
      />
      <div className="flex flex-1 flex-col border-x border-b border-foreground/12 bg-card p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[0.8125rem] leading-tight font-bold tracking-[-0.005em] uppercase decoration-1 underline-offset-[3px] group-hover:underline sm:text-[0.9375rem]">
            {product.name}
          </h3>
          <span className="hidden shrink-0 font-mono text-[0.6875rem] tabular sm:block">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-1 font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase">
          {product.serving}
          <span className="sm:hidden"> · {formatPrice(product.price)}</span>
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <p className="leading-none">
            <span className="font-display text-[1.75rem] font-extrabold tracking-[-0.045em] tabular sm:text-[2rem]">{formatMacro(totals.protein)}</span>
            <span className="ml-0.5 font-display text-base font-bold">g</span>
            <span className="eyebrow mt-1.5 block text-[0.5625rem] text-muted-foreground sm:text-[0.625rem]">Proteína</span>
          </p>
          <p className="text-right leading-none">
            <span className="font-display text-lg font-bold tracking-[-0.03em] tabular sm:text-xl">{formatWhole(totals.kcal)}</span>
            <span className="eyebrow mt-1.5 block text-[0.5625rem] text-muted-foreground sm:text-[0.625rem]">kcal</span>
          </p>
        </div>
        <MacroBar nutrients={totals} className="mt-3" />
        <AllergenChips ids={summary.allergens.map((hit) => hit.id)} className="mt-3" max={3} />
      </div>
    </Link>
  );
}
