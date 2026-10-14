import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  lead,
  className,
}: {
  id?: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 border-t-2 border-foreground pt-5 lg:grid-cols-12 lg:gap-8", className)}>
      <p className="eyebrow lg:col-span-3">
        <span className="tabular">{index}</span>
        <span className="mx-2 text-muted-foreground">/</span>
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="font-display text-[2.5rem] leading-[0.88] font-extrabold tracking-[-0.045em] text-balance uppercase sm:text-6xl lg:text-[4.75rem]">
          {title}
        </h2>
        {lead && <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</div>}
      </div>
    </div>
  );
}
