import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { productImage, type Product } from "@/lib/catalog";
import { entryFor, STATED_PROTEIN, SUGARFREE_WITH_ADDED, WELLDOSE_TAGS } from "@/lib/findings";
import { formatMacro, joinList } from "@/lib/format";

type Finding = { title: string; text: string; solution: string; example?: Product };

function findings(): Finding[] {
  const topProtein = STATED_PROTEIN.top;
  return [
    {
      title: `${STATED_PROTEIN.grams} g es lo que aporta el polvo`,
      text: `En los ${STATED_PROTEIN.count} productos que comunican ${STATED_PROTEIN.grams} g, la proteína total es mayor: ${joinList(topProtein.map((entry) => `${entry.product.name} ≈ ${formatMacro(entry.summary.totals.protein)} g`))}. Contar el total suma valor sin cambiar ni una receta.`,
      solution: "Cada ficha muestra la proteína total y de dónde viene cada gramo.",
      example: topProtein[0]?.product,
    },
    {
      title: "Sin lactosa no es sin leche",
      text: "La proteína isolatada y el yogurt griego sin lactosa siguen viniendo de la leche, y Welldose incluye albúmina de huevo. Para una alergia, que no es lo mismo que una intolerancia, esa diferencia importa.",
      solution: "Separa alérgenos de trazas y dice de qué ingrediente sale cada uno.",
      example: entryFor("pink-smoothie")?.product,
    },
    {
      title: "Apto celíacos, por confirmar",
      text: `La etiqueta de Welldose declara avena y posibles trazas de trigo, y hoy ${WELLDOSE_TAGS.taggedCeliac} productos con Welldose llevan el sello “apto celíacos”.`,
      solution: "Muestra las trazas declaradas; el sello queda sujeto a validarlo con el proveedor.",
      example: entryFor("promatcha-iced-or-hot")?.product,
    },
    {
      title: "Sin azúcar, con endulzantes",
      text: `${joinList(SUGARFREE_WITH_ADDED.map((entry) => entry.product.name))} aparecen como “sin azúcar” y llevan miel o agave. La alulosa y el fruto del monje no suman azúcar; la miel y el agave sí.`,
      solution: "Distingue azúcares añadidos de los naturales de la fruta. Informa, sin juzgar.",
      example: SUGARFREE_WITH_ADDED[0]?.product,
    },
  ];
}

export function FindingsSection() {
  return (
    <section id="notas" aria-labelledby="notas-title" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <SectionHeading
        id="notas-title"
        index="06"
        eyebrow="Notas de nutricionista"
        title={
          <>
            Lo que encontré <span className="italic">revisando su carta_</span>
          </>
        }
        lead="Son detalles normales cuando una carta crece, y justo para eso sirve la capa: los resuelve desde los ingredientes, de forma automática y con el tono de la marca."
      />

      <ol className="mt-14 grid gap-px border-y-2 border-foreground bg-foreground/15 md:grid-cols-2">
        {findings().map((finding, index) => (
          <li key={finding.title} className="flex flex-col bg-background py-8 md:px-8 md:odd:pl-0 md:even:pr-0">
            <div className="flex items-start justify-between gap-6">
              <span className="font-display text-6xl leading-none font-extrabold tracking-[-0.06em] sm:text-7xl">{String(index + 1).padStart(2, "0")}</span>
              {finding.example && (
                <Link href={`/carta/${finding.example.slug}`} className="group flex items-center gap-3 text-right" aria-label={`Ver la ficha de ${finding.example.name}`}>
                  <span className="hidden font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase group-hover:text-foreground sm:block">
                    Ver ejemplo
                    <span className="block text-foreground">{finding.example.name}</span>
                  </span>
                  <span className="relative size-14 shrink-0 overflow-hidden bg-photo">
                    <Image src={productImage(finding.example.slug)} alt="" fill sizes="56px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                </Link>
              )}
            </div>
            <h3 className="mt-6 font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] uppercase sm:text-3xl">{finding.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{finding.text}</p>
            <p className="mt-auto flex items-start gap-2 pt-6 text-sm font-medium">
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 rotate-45" />
              <span>
                <span className="eyebrow mr-2 text-muted-foreground">En la capa</span>
                {finding.solution}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
