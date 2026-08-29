"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { RegionDialog, type RegionStage } from "./region-dialog";
import { useLocale } from "./locale-provider";
import { cn } from "@/lib/utils/cn";

/**
 * The state and language control in the utility bar. Also answers the global
 * `parivahan:region` event so any page can open the same dialog.
 */
export function RegionTrigger({ className, variant = "utility" }: { className?: string; variant?: "utility" | "button" }) {
  const { region, language } = useLocale();
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<RegionStage>("region");

  useEffect(() => {
    function onOpen(event: Event) {
      const custom = event as CustomEvent<{ stage?: RegionStage }>;
      setStage(custom.detail?.stage === "language" ? "language" : "region");
      setOpen(true);
    }
    window.addEventListener("parivahan:region", onOpen);
    return () => window.removeEventListener("parivahan:region", onOpen);
  }, []);

  return <>
    <button
      onClick={() => { setStage("region"); setOpen(true); }}
      aria-haspopup="dialog"
      aria-label={`Change state and language. Currently ${region.name}, ${language.english}.`}
      className={cn(
        variant === "utility"
          ? "utility-button gap-1.5 whitespace-nowrap"
          : "inline-flex min-h-12 items-center gap-2 rounded-sm border border-line bg-surface px-4 font-semibold text-ink hover:border-blue-60",
        className,
      )}
    >
      <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{region.name} · {language.native}</span>
      <ChevronDown className="size-3.5 shrink-0" aria-hidden="true" />
    </button>
    <RegionDialog open={open} onOpenChange={setOpen} initialStage={stage} />
  </>;
}
