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

  const format = (input: number) => input.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const display = format(shown ?? 0);

  // Reserve the final value's width up front. With tabular numerals every digit is the same
  // advance, so this is exact, and counting up can no longer reflow the line and shift the
  // whole page. This single element was responsible for a 0.308 CLS.
  const reserved = `${(prefix + format(value)).length}ch`;

  return <span ref={ref} className="mono tabular-nums">
    <span className="inline-block text-left" style={{ minWidth: reserved }}>{prefix}{display}</span>
    {unit ? <span className="ml-1 text-[0.6em] font-semibold uppercase tracking-wide">{unit}</span> : null}
  </span>;
}
