import { cn } from "@/lib/utils";

export function Wordmark({ className, withCompany = true }: { className?: string; withCompany?: boolean }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-display text-[1em] font-extrabold tracking-[-0.02em] whitespace-nowrap">THE WELL CLUB</span>
      {withCompany && <span className="mt-[0.18em] font-display text-[0.36em] font-bold tracking-[0.04em]">COMPANY</span>}
    </span>
  );
}

export function StackedMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col font-display leading-[0.92] font-extrabold tracking-[-0.02em]", className)}>
      <span>THE</span>
      <span>WELL</span>
      <span>CLUB</span>
      <span className="leading-[0.6]">_</span>
    </span>
  );
}

export function Monogram({ className }: { className?: string }) {
  return <span className={cn("font-display font-extrabold tracking-[-0.03em]", className)}>TWC</span>;
}

export function WelldoseMark({ className }: { className?: string }) {
  return (
    <span className={cn("font-condensed font-bold tracking-[0.04em] [font-stretch:85%]", className)}>WELLDOSE</span>
  );
}
