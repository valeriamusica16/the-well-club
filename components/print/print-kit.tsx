"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

import { StackedMark, Wordmark } from "@/components/brand/wordmark";
import { OriginQr } from "@/components/qr/qr-code";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

function TableTent() {
  return (
    <article className="theme-ink @container aspect-[105/148] w-full max-w-[105mm] break-inside-avoid print:w-[105mm]">
      <div className="flex size-full flex-col justify-between p-[7cqw]">
        <Wordmark className="self-start text-[5.5cqw]" />
        <div>
          <p className="font-display text-[13cqw] leading-[0.86] font-extrabold tracking-[-0.05em] uppercase">
            ¿Qué tiene
            <span className="block italic">tu plato?_</span>
          </p>
          <p className="mt-[4cqw] text-[3.9cqw] leading-snug text-muted-foreground">Escanea y mira proteína, calorías, ingredientes y alérgenos de toda la carta.</p>
        </div>
        <div className="flex items-end justify-between gap-[4cqw]">
          <div className="size-[34cqw] shrink-0 bg-white p-[1.6cqw] text-[#0b0b0b]">
            <OriginQr path="/mesa" label="QR al modo mesa" />
          </div>
          <p className="text-right font-mono text-[2.8cqw] leading-tight tracking-[0.12em] uppercase">
            {SITE.tagline}
            <span className="mt-[1cqw] block text-muted-foreground">Modo mesa</span>
          </p>
        </div>
      </div>
    </article>
  );
}

function PlateTent() {
  return (
    <article className="@container aspect-[105/148] w-full max-w-[105mm] break-inside-avoid border border-[#0b0b0b] bg-white text-[#0b0b0b] print:w-[105mm]">
      <div className="flex size-full flex-col justify-between p-[7cqw]">
        <Wordmark className="self-start text-[5.5cqw]" />
        <div>
          <p className="font-display text-[14cqw] leading-[0.86] font-extrabold tracking-[-0.05em] uppercase">
            Arma tu
            <span className="block italic">plato_</span>
          </p>
          <p className="mt-[4cqw] text-[3.9cqw] leading-snug text-[#696965]">Elige proteína, carbohidrato y toppings, y mira en vivo cómo queda tu elección.</p>
        </div>
        <div className="flex items-end justify-between gap-[4cqw]">
          <div className="size-[34cqw] shrink-0 border border-[#0b0b0b]/15 p-[1.6cqw]">
            <OriginQr path="/arma-tu-plato" label="QR a Arma tu plato" />
          </div>
          <p className="text-right font-mono text-[2.8cqw] leading-tight tracking-[0.12em] uppercase">
            Salads
            <span className="mt-[1cqw] block text-[#696965]">Nutrición en vivo</span>
          </p>
        </div>
      </div>
    </article>
  );
}

function CounterPoster() {
  return (
    <article className="@container aspect-[148/210] w-full max-w-[148mm] break-inside-avoid border border-[#0b0b0b] bg-white text-[#0b0b0b] print:w-[148mm]">
      <div className="flex size-full flex-col p-[6cqw]">
        <div className="flex items-start justify-between">
          <StackedMark className="text-[7cqw]" />
          <p className="text-right font-mono text-[2cqw] tracking-[0.14em] uppercase">
            {SITE.address}
            <span className="block text-[#696965]">{SITE.city}</span>
          </p>
        </div>
        <p className="mt-auto font-display text-[13.5cqw] leading-[0.84] font-extrabold tracking-[-0.055em] uppercase">
          Eat well.
          <span className="block italic">Know well_</span>
        </p>
        <p className="mt-[3cqw] max-w-[80%] text-[3cqw] leading-snug text-[#696965]">
          Toda la carta con proteína, carbohidratos, grasas, calorías, ingredientes y alérgenos. Sin reemplazar la carta: pides como siempre.
        </p>
        <div className="mt-[5cqw] grid grid-cols-2 gap-[4cqw] border-t-2 border-[#0b0b0b] pt-[4cqw]">
          {[
            { path: "/mesa", title: "La carta", text: "Fichas de cada producto" },
            { path: "/arma-tu-plato", title: "Arma tu plato", text: "Macros en vivo" },
          ].map((item) => (
            <div key={item.path} className="flex items-center gap-[3cqw]">
              <div className="size-[18cqw] shrink-0">
                <OriginQr path={item.path} label={`QR a ${item.title}`} />
              </div>
              <p>
                <span className="block font-display text-[3.6cqw] leading-none font-extrabold uppercase">{item.title}</span>
                <span className="mt-[1cqw] block font-mono text-[2cqw] tracking-[0.1em] text-[#696965] uppercase">{item.text}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function Sticker() {
  return (
    <article className="@container grid aspect-square w-[45mm] break-inside-avoid place-items-center rounded-full border border-[#0b0b0b] bg-white text-center text-[#0b0b0b]">
      <div className="flex flex-col items-center">
        <span className="font-mono text-[6.5cqw] tracking-[0.14em] uppercase">Info nutricional</span>
        <div className="mt-[3cqw] size-[44cqw]">
          <OriginQr path="/mesa" label="QR al modo mesa" />
        </div>
        <span className="mt-[3cqw] font-display text-[8cqw] font-extrabold tracking-[-0.02em]">TWC_</span>
      </div>
    </article>
  );
}

export function PrintKit() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-8 sm:px-8 print:max-w-none print:p-0">
      <div className="print-hidden">
        <Link href="/#en-el-local" className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase hover:text-foreground">
          <ArrowLeft className="size-3.5" />
          Volver
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t-2 border-foreground pt-5">
          <div>
            <h1 className="font-display text-5xl leading-[0.88] font-extrabold tracking-[-0.05em] uppercase sm:text-6xl">
              Kit para imprimir<span className="italic">_</span>
            </h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Tarjetas de mesa A6, póster de mostrador A5 y stickers de 45 mm. Los QR apuntan a esta misma muestra; en producción, a su dominio.
            </p>
          </div>
          <Button size="lg" onClick={() => window.print()}>
            <Printer />
            Imprimir
          </Button>
        </div>
      </div>

      <section aria-label="Tarjetas de mesa" className="mt-12 print:mt-0">
        <p className="eyebrow mb-4 text-muted-foreground print-hidden">Tarjetas de mesa · A6</p>
        <div className="flex flex-wrap gap-6">
          <TableTent />
          <PlateTent />
        </div>
      </section>

      <section aria-label="Póster de mostrador" className="mt-14 break-before-page print:mt-0">
        <p className="eyebrow mb-4 text-muted-foreground print-hidden">Póster de mostrador · A5</p>
        <CounterPoster />
      </section>

      <section aria-label="Stickers" className="mt-14 break-before-page print:mt-0">
        <p className="eyebrow mb-4 text-muted-foreground print-hidden">Stickers · 45 mm</p>
        <div className="flex flex-wrap gap-5">
          {Array.from({ length: 6 }, (_, index) => (
            <Sticker key={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
