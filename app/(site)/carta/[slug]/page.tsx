import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductDetail } from "@/components/product/product-detail";
import { categoryOf, getProduct, productImage, PRODUCTS, type Product } from "@/lib/catalog";
import { formatMacro, formatWhole } from "@/lib/format";
import { nutritionFor } from "@/lib/nutrition";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/carta/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Producto no encontrado" };
  const { totals } = nutritionFor(product);
  const description = `${product.name}: ${formatMacro(totals.protein)} g de proteína y ${formatWhole(totals.kcal)} kcal, con carbohidratos, grasas, ingredientes y alérgenos a la vista.`;
  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} · The Well Club`,
      description,
      images: [{ url: productImage(product.slug), width: 800, height: 800, alt: product.name }],
    },
    twitter: { card: "summary_large_image", title: `${product.name} · The Well Club`, description, images: [productImage(product.slug)] },
  };
}

function relatedTo(product: Product) {
  return PRODUCTS.filter((other) => other.category === product.category && other.slug !== product.slug).slice(0, 4);
}

export default async function ProductPage({ params }: PageProps<"/carta/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = categoryOf(product);
  const related = relatedTo(product);

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-6 pb-28 sm:px-8 lg:px-12 lg:pt-10">
      <nav aria-label="Ruta de navegación" className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] uppercase">
        <Link href="/#carta" className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-3.5" />
          La carta
        </Link>
        <span className="text-foreground/30" aria-hidden="true">
          /
        </span>
        <span className="text-muted-foreground">{category.label}</span>
        <span className="text-foreground/30" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <section aria-label="Más productos de la misma categoría" className="mt-24 border-t-2 border-foreground pt-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <p className="font-display text-3xl font-extrabold tracking-[-0.04em] uppercase sm:text-4xl">
              Más de {category.label}
              <span className="italic">_</span>
            </p>
            <Link href="/#carta" className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase underline-offset-4 hover:underline">
              Toda la carta
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <ProductCard product={item} className="w-full" sizes="(min-width: 1024px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
