"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-browser";

export function useTweenedRecord(target: Record<string, number>, duration = 620) {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(target);
  const displayRef = useRef(target);

  useEffect(() => {
    if (reducedMotion) {
      displayRef.current = target;
      return;
    }
    const from = displayRef.current;
    const keys = [...new Set([...Object.keys(from), ...Object.keys(target)])];
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next: Record<string, number> = {};
      for (const key of keys) {
        const value = (from[key] ?? 0) + ((target[key] ?? 0) - (from[key] ?? 0)) * eased;
        if (progress < 1 || (target[key] ?? 0) > 0) next[key] = value;
      }
      displayRef.current = next;
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reducedMotion]);

  return reducedMotion ? target : display;
}
