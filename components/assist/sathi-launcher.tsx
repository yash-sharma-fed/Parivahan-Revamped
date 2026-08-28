"use client";

import { MessagesSquare, X } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Floating launcher for Saathi, the guided assistant.
 *
 * "Saathi" means companion, and sits deliberately close to Sarathi, the licence system it
 * helps you avoid having to know about. A floating launcher rather than a nav item, because
 * help is wanted at the moment a page confuses you, not from the top of the page.
 *
 * Sits above the mobile tab bar so it never covers navigation.
 */
export function SathiLauncher() {
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    function onOpen() { setOpen(true); setNudge(false); }
    function onClose() { setOpen(false); }
    window.addEventListener("parivahan:assist", onOpen);
    window.addEventListener("parivahan:assist-closed", onClose);
    return () => {
      window.removeEventListener("parivahan:assist", onOpen);
      window.removeEventListener("parivahan:assist-closed", onClose);
    };
  }, []);

  // A single, late, one-time nudge. Anything more insistent becomes the thing people
  // complain about on the real portal.
  useEffect(() => {
    if (sessionStorage.getItem("parivahan-saathi-seen")) return;
    const timer = window.setTimeout(() => setNudge(true), 9000);
    return () => window.clearTimeout(timer);
  }, []);

  function dismissNudge() {
    setNudge(false);
    sessionStorage.setItem("parivahan-saathi-seen", "1");
  }

  return <div className="fixed bottom-[calc(4.6rem+env(safe-area-inset-bottom))] right-4 z-[95] flex flex-col items-end gap-2 md:bottom-6 md:right-6">
    {nudge && !open && <div className="flex max-w-[17rem] items-start gap-2 rounded-lg border border-line bg-surface p-3 shadow-3">
      <p className="text-sm text-ink-2">
        Not sure which service you need? Tell <b className="text-ink">Saathi</b> what happened, in your own words.
      </p>
      <button onClick={dismissNudge} aria-label="Dismiss" className="grid size-6 shrink-0 place-items-center rounded-sm text-ink-3 hover:bg-line-2">
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>}

    <button
      onClick={() => {
        dismissNudge();
        window.dispatchEvent(new CustomEvent("parivahan:assist"));
      }}
      aria-label="Open Saathi, the guided assistant"
      aria-expanded={open}
      className="group flex min-h-14 items-center gap-2.5 rounded-full bg-blue-70 px-5 text-white shadow-3 transition-transform hover:-translate-y-0.5 hover:bg-blue-80 motion-reduce:transform-none"
    >
      <span className="relative grid size-7 shrink-0 place-items-center">
        <MessagesSquare className="size-6" strokeWidth={1.75} aria-hidden="true" />
        <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-[#3DD68C] ring-2 ring-blue-70" aria-hidden="true" />
      </span>
      <span className="font-semibold">Ask Saathi</span>
    </button>
  </div>;
}
