import { PlateBuilder } from "@/components/builder/plate-builder";
import { CompareSection } from "@/components/home/compare";
import { FindingsSection } from "@/components/home/findings";
import { Hero } from "@/components/home/hero";
import { LocalSection } from "@/components/home/local";
import { Marquee } from "@/components/home/marquee";
import { ProposalSection } from "@/components/home/proposal";
import { WelldoseSection } from "@/components/home/welldose";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCTS } from "@/lib/catalog";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <CompareSection />

      <section id="arma-tu-plato" aria-labelledby="plato-title" className="border-y-2 border-foreground bg-card/60">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <SectionHeading
            id="plato-title"
            index="02"
            eyebrow="Arma tu plato"
            title={
              <>
                Elige. Mira cómo queda. <span className="italic">Disfrútalo_</span>
              </>
            }
            lead="Los mismos seis pasos de su carta, ahora con nutrición en vivo: cada proteína, carbohidrato, topping o vinagreta suma sus gramos reales, y el plato se recalcula al instante."
          />
          <div className="mt-12">
            <PlateBuilder />
          </div>
        </div>
      </section>

      <section id="carta" aria-labelledby="carta-title" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="carta-title"
          index="03"
          eyebrow="La carta"
          title={
            <>
              {PRODUCTS.length} productos, <span className="italic">cada uno con su ficha_</span>
            </>
          }
          lead="Proteína, carbohidratos, grasas, calorías, ingredientes y alérgenos de toda la carta. Busca por ingrediente, filtra por lo que no puedes comer y abre cualquier producto para personalizarlo."
        />
        <div className="mt-12">
          <MenuExplorer />
        </div>
      </section>

      <WelldoseSection />
      <LocalSection />
      <FindingsSection />
      <ProposalSection />
    </>
  );
}
