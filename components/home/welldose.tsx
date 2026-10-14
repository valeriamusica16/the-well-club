import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { WELLDOSE_TAGS } from "@/lib/findings";
import { formatWhole } from "@/lib/format";
import { getIngredient, WELLDOSE_LABEL } from "@/lib/ingredients";
import { SITE } from "@/lib/site";

const POWDER = getIngredient("welldose");

function usage(grams: number) {
  const [kcal, protein] = POWDER.per100;
  return { protein: Math.round((protein * grams) / 100), kcal: formatWhole((kcal * grams) / 100) };
}

const USES = [
  { label: "Bebidas Pro/ iced y smoothies", grams: 24 },
  { label: "Pro/ en versión hot", grams: 12 },
  { label: "Scoop adicional · + $ 14.000", grams: 30 },
];

export function WelldoseSection() {
  return (
    <section id="welldose" aria-labelledby="welldose-title" className="theme-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-28">
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#efefef] lg:sticky lg:top-24">
            <Image src="/images/welldose/isolate.jpg" alt="Tarro de Welldose Hydrolyzed Whey Protein Isolate sabor vainilla" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <p className="absolute bottom-3 left-3 bg-[#0b0b0b] px-2 py-1 font-mono text-[0.5625rem] tracking-[0.1em] text-[#f3f3f1] uppercase">Foto: {SITE.welldoseHandle}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow">
            <span className="tabular">04</span>
            <span className="mx-2 text-muted-foreground">/</span>
            La proteína de la casa
          </p>
          <h2 id="welldose-title" className="mt-8 font-condensed uppercase">
            <span className="block text-lg font-bold tracking-[0.04em] text-gold [font-stretch:80%] sm:text-2xl">
              Welldose · Hydrolyzed whey protein
            </span>
            <span className="-ml-1 block text-[6.5rem] leading-[0.8] font-extrabold tracking-[-0.01em] [font-stretch:68%] sm:text-[11rem] xl:text-[13.5rem]">
              Isolate
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Es la proteína de las bebidas, smoothies y bowls de The Well Club, y la única pieza de la carta con etiqueta oficial. La capa la usa tal cual: cada
            gramo de polvo en la receta trae su proteína, sus calorías y sus alérgenos declarados.
          </p>

          <div className="mt-10 border-t-2 border-foreground">
            <div className="flex items-baseline justify-between gap-4 py-3">
              <p className="eyebrow">Etiqueta oficial · {WELLDOSE_LABEL.servingNote}</p>
              <p className="hidden font-mono text-[0.625rem] text-muted-foreground sm:block">Reg. {WELLDOSE_LABEL.registry}</p>
            </div>
            <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              {[
                [String(WELLDOSE_LABEL.protein), "g", "Proteína"],
                [String(WELLDOSE_LABEL.kcal), "", "Kcal"],
                [String(WELLDOSE_LABEL.carbs), "g", "Carbohidratos"],
                [String(WELLDOSE_LABEL.fat), "g", "Grasa · 0 g azúcar"],
              ].map(([value, unit, label]) => (
                <div key={label} className="bg-background py-4 pr-4 sm:py-5">
                  <dt className="eyebrow text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-condensed text-6xl leading-none font-extrabold [font-stretch:72%] sm:text-7xl">
                    {value}
                    {unit && <span className="ml-1 text-2xl">{unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.06em] text-muted-foreground uppercase">
              Sodio {WELLDOSE_LABEL.sodium} mg · Calcio {WELLDOSE_LABEL.calcium} mg · Endulzada con fruto del monje y sucralosa
            </p>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase">Cómo entra en cada receta</h3>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {USES.map((use) => {
                  const value = usage(use.grams);
                  return (
                    <li key={use.label} className="flex items-baseline justify-between gap-3 py-3">
                      <span className="text-sm">{use.label}</span>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground tabular">
                        {use.grams} g → <span className="text-foreground">{value.protein} g P</span> · {value.kcal} kcal
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase">Alérgenos declarados</h3>
              <div className="mt-4 border-l-2 border-gold pl-4">
                <p className="text-sm leading-relaxed">{WELLDOSE_LABEL.allergens}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Por eso cada producto con Welldose muestra leche y huevo en su ficha, aunque sea sin lactosa.
                </p>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                <span className="text-gold">Para validar.</span> La avena y las posibles trazas de trigo pueden afectar el sello “apto celíacos” que hoy tienen{" "}
                {WELLDOSE_TAGS.taggedCeliac} productos con Welldose. Vale la pena confirmarlo con el fabricante.
              </p>
            </div>
          </div>

          <details className="group mt-10 border-y border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-mono text-[0.6875rem] tracking-[0.1em] uppercase [&::-webkit-details-marker]:hidden">
              Ingredientes declarados
              <span className="text-lg leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{WELLDOSE_LABEL.ingredients}</p>
          </details>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.6875rem] tracking-[0.1em] uppercase">
            <a href={SITE.welldoseInstagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              {SITE.welldoseHandle}
              <ArrowUpRight className="size-3.5" />
            </a>
            <a href={SITE.welldoseUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              welldose.com.co
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
