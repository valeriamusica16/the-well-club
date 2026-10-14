import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PlateBuilder } from "@/components/builder/plate-builder";

export const metadata: Metadata = {
  title: "Arma tu plato",
  description: "Elige proteína, carbohidrato, frutas, cremoso, crunch y vinagreta, y mira en vivo las calorías, macros y alérgenos de tu plato de The Well Club.",
};

export default function PlatePage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-6 pb-28 sm:px-8 lg:px-12 lg:pt-10">
      <nav aria-label="Ruta de navegación" className="mb-8 font-mono text-[0.6875rem] tracking-[0.1em] uppercase">
        <Link href="/" className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-3.5" />
          Inicio
        </Link>
      </nav>
      <div className="grid gap-5 border-t-2 border-foreground pt-5 lg:grid-cols-12 lg:gap-8">
        <p className="eyebrow lg:col-span-3">Salads · Arma tu plato</p>
        <div className="lg:col-span-9">
          <h1 className="font-display text-[3rem] leading-[0.85] font-extrabold tracking-[-0.05em] uppercase sm:text-7xl lg:text-[6rem]">
            Arma tu plato<span className="italic">_</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Elige en el mismo orden de la carta. Cada opción muestra lo que aporta y el plato se recalcula al instante. Cuando te guste, pídelo en la carta o
            comparte el enlace.
          </p>
        </div>
      </div>
      <div className="mt-12">
        <PlateBuilder headingLevel="page" />
      </div>
    </div>
  );
}
