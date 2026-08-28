"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up once, the first time it scrolls into view. Readers who prefer reduced motion,
 * and anyone without IntersectionObserver, get the final value immediately rather than a
 * number that never arrives.
 */
export function Counter({ value, decimals = 0, prefix = "", unit }: { value: number; decimals?: number; prefix?: string; unit?: string }) {
  const [shown, setShown] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!node || reduced || typeof IntersectionObserver === "undefined") { setShown(value); return; }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const duration = 1100;
      const start = performance.now();
      let frame = 0;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        // Ease-out cubic: fast first, settles precisely on the real figure.
        setShown(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else setShown(value);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, { threshold: 0.4 });

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  const display = (shown ?? 0).toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return <span ref={ref} className="mono tabular-nums">
    {prefix}{display}{unit ? <span className="ml-1 text-[0.6em] font-semibold uppercase tracking-wide">{unit}</span> : null}
  </span>;
}
