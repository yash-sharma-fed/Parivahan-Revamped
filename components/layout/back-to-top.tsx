"use client";

import { ArrowUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

/** Treat "the very end" generously: sub-pixel rounding rarely lands the page exactly flush. */
const END_TOLERANCE = 24;
/** Below this much scrollable height there is nothing worth returning from. */
const WORTH_SHOWING = 400;

/**
 * Appears only once the reader has actually reached the bottom of a page, which keeps it out
 * of the way during reading and off short pages entirely.
 *
 * Sits bottom-left because Saathi already owns the bottom-right corner, and clears the mobile
 * tab bar using the same offset Saathi uses.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function check() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const remaining = scrollable - window.scrollY;
      setVisible(scrollable > WORTH_SHOWING && remaining <= END_TOLERANCE);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const toTop = useCallback(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // Send the keyboard back to the top too, without fighting the scroll we just started.
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, []);

  return <button
    type="button"
    onClick={toTop}
    aria-label="Back to top"
    tabIndex={visible ? 0 : -1}
    className={cn(
      "fixed bottom-[calc(4.6rem+env(safe-area-inset-bottom))] left-4 z-[95] inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-4 font-semibold text-ink shadow-3 transition-[opacity,transform] duration-200 hover:border-blue-60 hover:text-blue-70 motion-reduce:transition-none md:bottom-6 md:left-6",
      visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
    )}
    aria-hidden={!visible}
  >
    <ArrowUp className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
    <span className="hidden sm:inline">Back to top</span>
  </button>;
}
