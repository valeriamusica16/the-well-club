"use client";

import { useMemo } from "react";
import QRCode from "qrcode";

import { useOrigin } from "@/hooks/use-browser";
import { cn } from "@/lib/utils";

function modulesPath(value: string) {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" });
  let path = "";
  for (let y = 0; y < modules.size; y += 1) {
    for (let x = 0; x < modules.size; x += 1) {
      if (modules.data[y * modules.size + x]) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return { size: modules.size, path };
}

export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const { size, path } = useMemo(() => modulesPath(value), [value]);
  return (
    <svg
      viewBox={`-1 -1 ${size + 2} ${size + 2}`}
      className={cn("size-full", className)}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export function QrPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("grid size-full grid-cols-7 gap-1 p-1 opacity-15", className)} aria-hidden="true">
      {Array.from({ length: 49 }, (_, index) => (
        <span key={index} className={cn("rounded-[2px] bg-current", index % 3 === 0 && "opacity-0")} />
      ))}
    </div>
  );
}

export function OriginQr({ path, label, className }: { path: string; label: string; className?: string }) {
  const origin = useOrigin();
  if (!origin) return <QrPlaceholder className={className} />;
  return <QrCode value={`${origin}${path}`} label={label} className={className} />;
}
