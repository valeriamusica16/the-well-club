"use client";

import { useId, useState, type ReactNode } from "react";

import { useTweenedRecord } from "@/hooks/use-tween";
import { cn } from "@/lib/utils";

export type PlateSegment = { key: string; label: string; color: string };

const SIZE = 400;
const CENTER = SIZE / 2;
const OUTER = 158;
const INNER = 82;
const GAP = 0.022;

function point(radius: number, angle: number) {
  return `${(CENTER + radius * Math.cos(angle)).toFixed(2)} ${(CENTER + radius * Math.sin(angle)).toFixed(2)}`;
}

function sectorPath(start: number, end: number) {
  const sweep = Math.min(end - start, Math.PI * 2 - 0.0001);
  const finish = start + sweep;
  const large = sweep > Math.PI ? 1 : 0;
  return [
    `M${point(OUTER, start)}`,
    `A${OUTER} ${OUTER} 0 ${large} 1 ${point(OUTER, finish)}`,
    `L${point(INNER, finish)}`,
    `A${INNER} ${INNER} 0 ${large} 0 ${point(INNER, start)}`,
    "Z",
  ].join(" ");
}

function seeded(index: number) {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function layoutArcs(segments: PlateSegment[], display: Record<string, number>) {
  const total = segments.reduce((sum, segment) => sum + display[segment.key], 0) || 1;
  const arcs: { segment: PlateSegment; start: number; end: number; sweep: number }[] = [];
  let cursor = -Math.PI / 2;
  for (const segment of segments) {
    const sweep = (display[segment.key] / total) * Math.PI * 2;
    const pad = Math.min(GAP / 2, sweep / 4);
    arcs.push({ segment, start: cursor + pad, end: cursor + sweep - pad, sweep });
    cursor += sweep;
  }
  return arcs;
}

const GRAIN = Array.from({ length: 46 }, (_, index) => ({
  x: seeded(index + 1) * 40,
  y: seeded(index + 101) * 40,
  r: 0.35 + seeded(index + 201) * 0.75,
  o: 0.18 + seeded(index + 301) * 0.32,
}));

export function PlateChart({
  segments,
  values,
  center,
  unit,
  className,
}: {
  segments: PlateSegment[];
  values: Record<string, number>;
  center: ReactNode;
  unit: string;
  className?: string;
}) {
  const id = useId();
  const display = useTweenedRecord(values);
  const [active, setActive] = useState<string | null>(null);
  const arcs = layoutArcs(
    segments.filter((segment) => (display[segment.key] ?? 0) > 0.0001),
    display,
  );
  const targetTotal = Object.values(values).reduce((sum, value) => sum + value, 0) || 1;

  const legend = segments.filter((segment) => (values[segment.key] ?? 0) > 0);
  const summary = legend.map((segment) => `${segment.label} ${Math.round(((values[segment.key] ?? 0) / targetTotal) * 100)} %`).join(", ");

  return (
    <div className={className}>
      <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
        <div
          className="speckle absolute inset-0 rounded-full shadow-[0_34px_60px_-34px_rgb(0_0_0/0.45),inset_0_0_0_1px_rgb(0_0_0/0.06)]"
          aria-hidden="true"
        />
        <div className="absolute inset-[6.5%] rounded-full shadow-[inset_0_2px_6px_rgb(0_0_0/0.08),0_1px_0_rgb(255_255_255/0.9)]" aria-hidden="true" />
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" role="img" aria-label={`Composición del plato por ${unit}: ${summary}`}>
          <defs>
            <pattern id={`${id}-grain`} width="40" height="40" patternUnits="userSpaceOnUse">
              {GRAIN.map((dot, index) => (
                <circle key={index} cx={dot.x} cy={dot.y} r={dot.r} fill="#1b1612" fillOpacity={dot.o} />
              ))}
            </pattern>
          </defs>
          {arcs.map(({ segment, start, end, sweep }) =>
            sweep > 0.004 ? (
              <g
                key={segment.key}
                className="transition-opacity duration-300"
                opacity={active && active !== segment.key ? 0.28 : 1}
                onPointerEnter={() => setActive(segment.key)}
                onPointerLeave={() => setActive(null)}
              >
                <path d={sectorPath(start, end)} fill={segment.color} />
                <path d={sectorPath(start, end)} fill={`url(#${id}-grain)`} style={{ mixBlendMode: "multiply" }} opacity={0.55} />
              </g>
            ) : null,
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">{center}</div>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {legend.map((segment) => (
          <li key={segment.key}>
            <button
              type="button"
              className={cn(
                "flex w-full cursor-default items-center gap-2 text-left text-xs transition-opacity",
                active && active !== segment.key && "opacity-40",
              )}
              onPointerEnter={() => setActive(segment.key)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(segment.key)}
              onBlur={() => setActive(null)}
            >
              <span className="size-2.5 shrink-0 rounded-full ring-1 ring-foreground/15" style={{ backgroundColor: segment.color }} aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{segment.label}</span>
              <span className="tabular shrink-0 font-mono text-[0.6875rem] text-muted-foreground">
                {Math.round(((values[segment.key] ?? 0) / targetTotal) * 100)} %
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
