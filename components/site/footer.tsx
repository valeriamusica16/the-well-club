import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StackedMark } from "@/components/brand/wordmark";
import { SITE } from "@/lib/site";

const LINKS = [
  {
    title: "La experiencia",
    items: [
      { href: "/arma-tu-plato", label: "Arma tu plato" },
      { href: "/#carta", label: "Carta con fichas" },
      { href: "/mesa", label: "Modo mesa (QR)" },
      { href: "/imprimir", label: "Material para imprimir" },
    ],
  },
  {
    title: "The Well Club",
    items: [
      { href: SITE.menuUrl, label: "Carta actual en niceeat", external: true },
      { href: SITE.mapsUrl, label: "Cómo llegar", external: true },
    ],
  },
  {
    title: "Welldose",
    items: [
      { href: SITE.welldoseInstagram, label: `Instagram ${SITE.welldoseHandle}`, external: true },
      { href: SITE.welldoseUrl, label: "welldose.com.co", external: true },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="theme-ink mt-auto print-hidden">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <StackedMark className="text-[3.5rem] sm:text-7xl" />
            <p className="mt-6 max-w-xs font-display text-lg font-bold italic">{SITE.tagline}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {LINKS.map((column) => (
              <div key={column.title}>
                <p className="eyebrow text-muted-foreground">{column.title}</p>
                <ul className="mt-4 grid gap-2.5 text-sm">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      {"external" in item ? (
                        <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                          {item.label}
                          <ArrowUpRight className="size-3.5 opacity-60" />
                        </a>
                      ) : (
                        <Link href={item.href} className="hover:underline">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="sm:col-span-3">
              <p className="eyebrow text-muted-foreground">Visítanos</p>
              <p className="mt-4 text-sm">
                {SITE.address} · {SITE.city}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground lg:grid-cols-12">
          <p className="lg:col-span-8">
            <span className="text-foreground">Sobre esta muestra. </span>
            Los valores nutricionales se calcularon a partir de las descripciones de la carta, gramajes estimados y tablas de composición de referencia. Los de la
            proteína Welldose ISOLATE salen de su etiqueta oficial. Antes de publicar, cada ficha se valida con las recetas y fichas técnicas reales de The Well
            Club. Fotos y textos de producto: carta The Well Club.
          </p>
          <p className="lg:col-span-4 lg:text-right">
            Propuesta, contenido nutricional y desarrollo:
            <span className="block text-foreground">
              {SITE.author} · {SITE.authorRole}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
