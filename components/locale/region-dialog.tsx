"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check, ChevronLeft, Crosshair, Globe, Languages as LanguagesIcon, MapPin, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DialogScrim } from "@/components/ui/dialog-scrim";
import { useLocale } from "./locale-provider";
import { getLanguage, languages, regions } from "@/lib/locale/regions";
import { cn } from "@/lib/utils/cn";

function normalise(value: string) { return value.toLocaleLowerCase("en-IN").trim(); }

export type RegionStage = "region" | "language";

/**
 * State and language chooser. `initialStage` lets a caller open straight into the language
 * step, which is what the language control in the utility bar needs.
 */
export function RegionDialog({ open, onOpenChange, initialStage = "region" }: { open: boolean; onOpenChange: (open: boolean) => void; initialStage?: RegionStage }) {
  const locale = useLocale();
  const [stage, setStage] = useState<RegionStage>(initialStage);
  const scroller = useRef<HTMLDivElement>(null);
  const [draftRegion, setDraftRegion] = useState(locale.regionCode);
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState<"idle" | "working" | "denied" | "unsupported">("idle");

  useEffect(() => {
    if (!open) return;
    setStage(initialStage); setDraftRegion(locale.regionCode); setQuery(""); setLocating("idle");
  }, [open, initialStage, locale.regionCode]);

  // Each step is a fresh list, so it starts at the top. Carrying the state list scroll
  // position into the language list drops you into the middle of unrelated options.
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [stage]);

  const filteredRegions = useMemo(() => {
    const needle = normalise(query);
    if (!needle) return regions;
    return regions.filter((region) =>
      normalise(region.name).includes(needle) ||
      normalise(region.code).includes(needle) ||
      region.languages.some((code) => normalise(getLanguage(code).english).includes(needle) || getLanguage(code).native.includes(query.trim())),
    );
  }, [query]);

  const region = regions.find((item) => item.code === draftRegion) ?? regions[0]!;
  const suggested = region.languages.map(getLanguage);
  const others = useMemo(() => {
    const suggestedCodes = new Set(region.languages);
    const needle = normalise(query);
    return languages
      .filter((language) => !suggestedCodes.has(language.code))
      .filter((language) => !needle || normalise(language.english).includes(needle) || language.native.includes(query.trim()));
  }, [query, region]);

  async function detectLocation() {
    setLocating("working");
    const outcome = await locale.detectPreciseLocation();
    if (outcome === "ok") { setDraftRegion(locale.regionCode); setLocating("idle"); }
    else setLocating(outcome);
  }

  function commit(languageCode: string) {
    locale.choose(draftRegion, languageCode);
    onOpenChange(false);
  }

  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <DialogScrim />
      <Dialog.Content className="fixed inset-x-0 bottom-0 z-[121] flex max-h-[88vh] flex-col rounded-t-lg bg-surface shadow-3 sm:inset-0 sm:m-auto sm:h-[min(40rem,88vh)] sm:max-w-2xl sm:rounded-lg">
        <div className="flex items-start gap-3 border-b border-line p-5">
          {stage === "language" && <button onClick={() => setStage("region")} className="grid size-10 shrink-0 place-items-center rounded-sm border border-line hover:bg-blue-05" aria-label="Back to states">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>}
          <div className="min-w-0 flex-1">
            <Dialog.Title className="text-xl font-bold">
              {stage === "region" ? "Choose your state" : `Choose a language`}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-ink-2">
              {stage === "region"
                ? "Fees, RTO names, and lead times follow the state. We guessed from your connection, so change it if that is wrong."
                : <>Languages common in {region.name} are listed first. You can pick any language, wherever you are.</>}
            </Dialog.Description>
          </div>
          <Dialog.Close className="grid size-10 shrink-0 place-items-center rounded-sm hover:bg-blue-05" aria-label="Close">
            <X className="size-5" aria-hidden="true" />
          </Dialog.Close>
        </div>

        <div className="border-b border-line p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-3" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field"
              style={{ paddingLeft: "2.6rem" }}
              placeholder={stage === "region" ? "Search states, union territories, or a language…" : "Search languages…"}
              aria-label={stage === "region" ? "Search states" : "Search languages"}
              autoComplete="off"
            />
          </div>
          {stage === "region" && <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button size="sm" variant="quiet" onClick={() => void detectLocation()} disabled={locating === "working"}>
              <Crosshair className="size-4" aria-hidden="true" />
              {locating === "working" ? "Locating…" : "Use my precise location"}
            </Button>
            {locale.source === "network" && <span className="inline-flex items-center gap-1 text-xs text-ink-2"><Globe className="size-3.5" aria-hidden="true" />Guessed from your connection</span>}
            {locating === "denied" && <span className="text-xs font-semibold text-amber">Location permission was declined. Pick a state below.</span>}
            {locating === "unsupported" && <span className="text-xs font-semibold text-amber">This browser cannot share a location. Pick a state below.</span>}
          </div>}
        </div>

        <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto p-4">
          {stage === "region" ? <>
            {filteredRegions.length === 0 && <p className="p-6 text-center text-sm text-ink-2">No state or union territory matches &ldquo;{query}&rdquo;.</p>}
            <ul className="grid gap-1 sm:grid-cols-2">
              {filteredRegions.map((item) => {
                const active = item.code === draftRegion;
                return <li key={item.code}>
                  <button
                    onClick={() => { setDraftRegion(item.code); setQuery(""); setStage("language"); }}
                    aria-current={active ? "true" : undefined}
                    className={cn("flex w-full min-h-[56px] items-center gap-3 rounded-sm border px-3 py-2 text-left hover:border-blue-60 hover:bg-blue-05", active ? "border-blue-70 bg-blue-05" : "border-transparent")}
                  >
                    <span className="mono grid size-9 shrink-0 place-items-center rounded bg-blue-10 text-xs font-bold text-blue-70" aria-hidden="true">{item.code}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{item.name}</span>
                      <span className="block truncate text-xs text-ink-2">{item.languages.slice(0, 3).map((code) => getLanguage(code).native).join(" · ")}</span>
                    </span>
                    {active && <Check className="size-4 shrink-0 text-blue-70" aria-hidden="true" />}
                  </button>
                </li>;
              })}
            </ul>
          </> : <>
            <p className="flex items-center gap-2 px-1 pb-2 text-[0.68rem] font-bold uppercase tracking-[.1em] text-ink-3">
              <MapPin className="size-3.5" aria-hidden="true" />Common in {region.name}
            </p>
            <LanguageGrid items={suggested} current={locale.languageCode} onPick={commit} />
            {others.length > 0 && <>
              <p className="mt-5 flex items-center gap-2 px-1 pb-2 text-[0.68rem] font-bold uppercase tracking-[.1em] text-ink-3">
                <LanguagesIcon className="size-3.5" aria-hidden="true" />Every other language
              </p>
              <LanguageGrid items={others} current={locale.languageCode} onPick={commit} />
            </>}
          </>}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg p-4">
          <p className="text-xs text-ink-2">
            Currently <b>{locale.region.name}</b> · <b>{locale.language.native}</b>
          </p>
          {stage === "region"
            ? <Button size="sm" onClick={() => setStage("language")}>Next: choose a language</Button>
            : <Button size="sm" variant="quiet" onClick={() => commit(locale.languageCode)}>Keep {locale.language.native}</Button>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

function LanguageGrid({ items, current, onPick }: { items: readonly { code: string; english: string; native: string }[]; current: string; onPick: (code: string) => void }) {
  return <ul className="grid gap-1 sm:grid-cols-2">
    {items.map((language) => {
      const active = language.code === current;
      return <li key={language.code}>
        <button
          onClick={() => onPick(language.code)}
          aria-current={active ? "true" : undefined}
          className={cn("flex w-full min-h-[52px] items-center gap-3 rounded-sm border px-3 py-2 text-left hover:border-blue-60 hover:bg-blue-05", active ? "border-blue-70 bg-blue-05" : "border-transparent")}
        >
          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold">{language.native}</span>
            {language.native !== language.english && <span className="block truncate text-xs text-ink-2">{language.english}</span>}
          </span>
          {active && <Check className="size-4 shrink-0 text-blue-70" aria-hidden="true" />}
        </button>
      </li>;
    })}
  </ul>;
}
