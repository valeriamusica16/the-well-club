import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCTS } from "@/lib/catalog";
import { SITE } from "@/lib/site";

const STEPS = [
  {
    title: "Estructurar",
    text: "Recetas con gramajes reales, fichas técnicas de proveedores y alérgenos por ingrediente. La parte de nutricionista: que cada número sea correcto y se entienda.",
  },
  {
    title: "Diseñar",
    text: "Fiel a su identidad: blanco, negro, su tipografía y su comida como protagonista. Rápida, clara y pensada primero para el celular.",
  },
  {
    title: "Integrar",
    text: "QR en mesas y mostrador, enlaces desde niceeat y desde Instagram. Su sistema de pedidos sigue igual.",
  },
  {
    title: "Mantener",
    text: "Productos nuevos, cambios de receta o de precio, actualizados en minutos para que la información nunca quede vieja.",
  },
];

const INCLUDES = [
  `Ficha nutricional de los ${PRODUCTS.length} productos`,
  "Arma tu plato con nutrición en vivo",
  "Modo mesa para QR",
  "Kit imprimible de QR con su marca",
  "Enlaces de ida y vuelta con la carta niceeat",
  "Base de recetas lista para actualizar",
];

const NEEDS = [
  "Recetas con gramajes de cocina",
  "Fichas técnicas de proveedores (Padam, panes, spreads, helados)",
  "Precios y fotos vigentes",
  "Una revisión final con el equipo de cocina",
];

export function ProposalSection() {
  return (
    <section id="propuesta" aria-labelledby="propuesta-title" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <SectionHeading
        id="propuesta-title"
        index="07"
        eyebrow="La propuesta"
        title={
          <>
            Información clara, <span className="italic">sin convertir la comida en restricción_</span>
          </>
        }
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-display text-2xl leading-snug font-bold tracking-[-0.02em] text-balance sm:text-3xl">
            Me encanta el concepto que han creado alrededor de una alimentación funcional, rica en proteína y a la vez disfrutable. Esta es la propuesta visual
            que les ofrecí, para que la vean funcionando.
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Como nutricionista funcional aporto la estructura y la comunicación de la información; como desarrolladora y diseñadora, una experiencia rápida,
            bonita, intuitiva y alineada con The Well Club. Para esta muestra usé su carta real, sus fotos y la etiqueta de su proteína.
          </p>
          <div className="mt-10 border-t-2 border-foreground pt-4">
            <p className="font-display text-3xl font-extrabold tracking-[-0.04em] uppercase">{SITE.author}</p>
            <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase">{SITE.authorRole}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="grid gap-px bg-foreground/15 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step.title} className="bg-background p-0 py-6 sm:p-6 sm:odd:pl-0">
                <span className="font-mono text-[0.6875rem] text-muted-foreground tabular">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] uppercase">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-10 border-t-2 border-foreground pt-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Qué incluye</p>
              <ul className="mt-4 grid gap-2.5">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span className="mt-[0.55em] h-px w-3 shrink-0 bg-foreground" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Qué necesito de ustedes</p>
              <ul className="mt-4 grid gap-2.5">
                {NEEDS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span className="mt-[0.55em] h-px w-3 shrink-0 bg-foreground" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
