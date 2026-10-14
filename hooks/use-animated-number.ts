"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-browser";

export function useAnimatedNumber(target: number, duration = 480) {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    if (reducedMotion) {
      currentRef.current = target;
      return;
    }
    const from = currentRef.current;
    if (from === target) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (target - from) * eased;
      currentRef.current = next;
      setValue(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reducedMotion]);

  return reducedMotion ? target : value;
}
