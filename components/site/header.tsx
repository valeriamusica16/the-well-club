"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, QrCode } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV, SITE } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/12 bg-background print-hidden">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="text-[1.0625rem] outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${SITE.name}, inicio`}>
          <Wordmark withCompany={false} />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase decoration-1 underline-offset-[5px] transition-colors hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <Link href="/mesa">
              <QrCode />
              Modo mesa
            </Link>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/arma-tu-plato">Arma tu plato</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="lg:hidden" aria-label="Abrir menú">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="px-6 pt-20 pb-8">
              <SheetTitle className="sr-only">Menú</SheetTitle>
              <SheetDescription className="sr-only">Secciones de la muestra</SheetDescription>
              <nav aria-label="Menú móvil" className="flex flex-col">
                {NAV.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-foreground/15 py-4 font-display text-3xl font-extrabold tracking-[-0.04em] uppercase"
                  >
                    <span className="font-mono text-[0.6875rem] font-normal tracking-normal text-muted-foreground tabular">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 pt-10">
                <Button asChild size="lg">
                  <Link href="/arma-tu-plato" onClick={() => setOpen(false)}>
                    Arma tu plato
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/mesa" onClick={() => setOpen(false)}>
                    <QrCode />
                    Modo mesa
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function AnnouncementBar() {
  return (
    <div className="theme-ink print-hidden">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-6 px-5 font-mono text-[0.625rem] tracking-[0.14em] uppercase sm:px-8 lg:px-12">
        <p className="truncate">
          Muestra interactiva para The Well Club<span className="hidden sm:inline"> · por {SITE.author}</span>
        </p>
        <p className="hidden text-muted-foreground md:block">{SITE.manifesto}</p>
      </div>
    </div>
  );
}
