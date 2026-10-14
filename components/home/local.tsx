import Link from "next/link";
import { ArrowUpRight, AtSign, Printer, QrCode, UtensilsCrossed } from "lucide-react";

import { OriginQr } from "@/components/qr/qr-code";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const STEPS = [
  { title: "Escanea el QR de la mesa", text: "Se abre el modo mesa en el celular, sin descargar nada ni registrarse." },
  { title: "Elige con la ficha a la mano", text: "Busca por ingrediente, filtra por alérgeno, compara proteína y calorías, o arma tu plato." },
  { title: "Pide como siempre", text: "“Pedir en la carta” abre ese mismo producto en su carta niceeat. Nada cambia en caja ni en cocina." },
];

const TOUCHPOINTS = [
  {
    icon: UtensilsCrossed,
    title: "En la mesa y el mostrador",
    text: "Un QR discreto en blanco y negro, con su identidad. Incluye el kit para imprimir.",
    href: "/imprimir",
    cta: "Ver el kit imprimible",
  },
  {
    icon: QrCode,
    title: "En su carta niceeat",
    text: "Un enlace “Info nutricional” en cada producto lleva a su ficha, y la ficha regresa al pedido.",
    href: SITE.menuUrl,
    cta: "Abrir su carta actual",
    external: true,
  },
  {
    icon: AtSign,
    title: "En Instagram",
    text: "Enlace en la bio y una historia destacada “Nutrición” para quien quiere saber antes de llegar.",
    href: "/arma-tu-plato",
    cta: "Probar Arma tu plato",
  },
];

export function LocalSection() {
  return (
    <section id="en-el-local" aria-labelledby="local-title" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <SectionHeading
        id="local-title"
        index="05"
        eyebrow="En el local"
        title={
          <>
            Escanea, elige y <span className="italic">pide como siempre_</span>
          </>
        }
        lead="No reemplaza la carta que ya usan: la complementa. Un QR en cada mesa abre la capa nutricional, y cada ficha lleva de vuelta al pedido en niceeat."
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <ol className="border-t border-foreground/15">
            {STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-foreground/15 py-6 sm:grid-cols-[5rem_1fr]">
                <span className="font-display text-4xl leading-none font-extrabold tracking-[-0.05em] sm:text-5xl">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-xl font-extrabold tracking-[-0.02em] uppercase sm:text-2xl">{step.title}</p>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-6 border-2 border-foreground bg-card p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="size-36 shrink-0 bg-white p-2 text-[#0b0b0b] sm:size-40">
              <OriginQr path="/mesa" label="Código QR para abrir el modo mesa" />
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Pruébalo ahora</p>
              <p className="mt-2 font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] uppercase">Escanéalo con tu celular</p>
              <p className="mt-2 text-sm text-muted-foreground">Es el mismo QR que iría en las mesas de City Plaza.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <Link href="/mesa">
                    <QrCode />
                    Abrir modo mesa
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/imprimir">
                    <Printer />
                    Kit para imprimir
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden justify-center md:flex lg:col-span-5">
          <div className="relative">
            <div className="relative h-[620px] w-[300px] overflow-hidden rounded-[46px] border-[10px] border-[#0b0b0b] bg-[#0b0b0b] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
              <div className="absolute top-2 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0b0b0b]" aria-hidden="true" />
              <div className="size-full overflow-hidden rounded-[36px] bg-background">
                <iframe
                  src="/mesa"
                  title="Vista previa del modo mesa"
                  loading="lazy"
                  className="origin-top-left border-0"
                  style={{ width: 390, height: 835, transform: "scale(0.718)" }}
                />
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase">Modo mesa · en vivo</p>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-px border-y-2 border-foreground bg-foreground/15 md:grid-cols-3">
        {TOUCHPOINTS.map((point) => {
          const Icon = point.icon;
          const content = (
            <>
              <Icon className="size-5" strokeWidth={1.5} />
              <p className="mt-6 font-display text-xl font-extrabold tracking-[-0.02em] uppercase">{point.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase group-hover:underline">
                {point.cta}
                <ArrowUpRight className="size-3.5" />
              </span>
            </>
          );
          return point.external ? (
            <a key={point.title} href={point.href} target="_blank" rel="noreferrer" className="group flex flex-col bg-background py-8 md:px-6 md:first:pl-0">
              {content}
            </a>
          ) : (
            <Link key={point.title} href={point.href} className="group flex flex-col bg-background py-8 md:px-6 md:first:pl-0">
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
