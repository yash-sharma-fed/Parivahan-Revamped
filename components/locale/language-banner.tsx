"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RegionDialog } from "./region-dialog";
import { useLocale } from "./locale-provider";
import { getLanguage } from "@/lib/locale/regions";
import { cn } from "@/lib/utils/cn";

/**
 * Homepage explainer for how the state was chosen, with the region's own languages as
 * one-tap switches. Anything not listed is reachable through the full dialog.
 */
export function LanguageBanner() {
  const { region, language, languageCode, setLanguage, source } = useLocale();
  const [open, setOpen] = useState(false);
  const quick = region.languages.slice(0, 4).map(getLanguage);

  const reason = source === "device" ? "We used the location you shared."
    : source === "chosen" ? "You chose this state."
    : source === "network" ? "We guessed this from your connection."
    : "This is the default state until you choose one.";

  return <div className="rounded-lg border border-line bg-blue-05 p-6 sm:p-8">
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0">
        <span className="eyebrow text-blue-70">State and Language</span>
        <h2 className="mt-2 text-xl font-bold">Showing {region.name} rules</h2>
        <p className="mt-2 max-w-xl text-sm text-ink-2">
          {reason} Fees, RTO names, and lead times all follow the state. Language is separate, so you can read in {language.native} wherever you are.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {quick.map((item) => <button
          key={item.code}
          onClick={() => setLanguage(item.code)}
          aria-pressed={item.code === languageCode}
          className={cn(
            "min-h-[46px] rounded-full px-4 font-semibold",
            item.code === languageCode ? "bg-blue-70 text-white" : "border border-line bg-surface text-ink hover:border-blue-60",
          )}
        >{item.native}</button>)}
        <Button variant="quiet" onClick={() => setOpen(true)}>
          <Globe className="size-5" aria-hidden="true" />Change state or language
        </Button>
      </div>
    </div>
    <RegionDialog open={open} onOpenChange={setOpen} />
  </div>;
}
