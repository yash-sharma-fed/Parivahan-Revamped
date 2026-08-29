"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { isStaleBuildError } from "@/lib/errors";

const RELOAD_MARK = "parivahan-chunk-reload";

/**
 * Reloading is the only cure for a stale build: `reset()` re-renders this boundary, which
 * requests the same dead chunk and fails again. Guarded by a timestamp so a genuinely
 * broken route degrades to the message below instead of reloading forever.
 */
function recoverFromStaleBuild() {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_MARK) ?? 0);
    if (Date.now() - last < 10_000) return false;
    sessionStorage.setItem(RELOAD_MARK, String(Date.now()));
  } catch {
    // Private mode can throw on sessionStorage; one reload is still better than a dead page.
  }
  window.location.reload();
  return true;
}

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const stale = isStaleBuildError(error);

  useEffect(() => { if (stale) recoverFromStaleBuild(); }, [stale]);

  return <div className="page-wrap py-16">
    <div role="alert" className="mx-auto max-w-xl rounded-lg border border-red bg-red-10 p-7">
      <h1 className="text-2xl font-bold text-red">This Service Could Not Load</h1>
      <p className="mt-2 text-ink-2">
        {stale
          ? "A newer version of this site was published while your tab was open. Reloading now to pick it up."
          : "Retry the screen. Your saved prototype state remains in this browser."}
      </p>
      <Button className="mt-5" onClick={() => { if (!stale || !recoverFromStaleBuild()) reset(); }}>
        {stale ? "Reload This Page" : "Retry This Service"}
      </Button>
    </div>
  </div>;
}
