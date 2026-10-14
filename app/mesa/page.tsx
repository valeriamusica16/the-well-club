import type { Metadata } from "next";

import { MesaMenu } from "@/components/mesa/mesa-menu";

export const metadata: Metadata = {
  title: "Modo mesa",
  description: "La carta de The Well Club con proteína, calorías, ingredientes y alérgenos de cada producto, pensada para abrirse desde el QR de la mesa.",
};

export default function MesaPage() {
  return (
    <main className="flex-1">
      <MesaMenu />
    </main>
  );
}
