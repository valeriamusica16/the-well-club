import Link from "next/link";
import { QrCode } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <Link href="/" className="text-xl" aria-label="Volver al inicio">
        <Wordmark />
      </Link>
      <p className="mt-14 font-display text-[8rem] leading-none font-extrabold tracking-[-0.06em] sm:text-[11rem]">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-balance uppercase sm:text-4xl">
        Esto no está en la carta<span className="italic">_</span>
      </h1>
      <p className="mt-3 max-w-sm text-muted-foreground">Puede que el enlace haya cambiado. Todo lo demás sigue aquí.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Button asChild size="lg">
          <Link href="/#carta">Ver la carta</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/mesa">
            <QrCode />
            Modo mesa
          </Link>
        </Button>
      </div>
    </main>
  );
}
