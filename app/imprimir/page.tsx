import type { Metadata } from "next";

import { PrintKit } from "@/components/print/print-kit";

export const metadata: Metadata = {
  title: "Kit para imprimir",
  description: "Tarjetas de mesa, póster de mostrador y stickers con QR a la capa nutricional de The Well Club.",
};

export default function PrintPage() {
  return (
    <main className="flex-1">
      <PrintKit />
    </main>
  );
}
