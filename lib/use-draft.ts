"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Draft<T> = { step: number; values: T; savedAt: number };

const PREFIX = "parivahan-draft:";

/**
 * Keeps a multi-step form alive across reloads, crashes, and closed tabs.
 *
 * The live portal is notorious for dropping a part-filled application when its session
 * expires, so nothing here depends on a session at all: every change is written to
 * localStorage and restored on the next visit. `ready` gates the first render so a restored
 * draft never flashes the empty form first.
 */
export function useDraft<T extends object>(key: string, initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState<Date | null>(null);
  const storageKey = PREFIX + key;
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const draft = JSON.parse(saved) as Draft<T>;
        setValues((current) => ({ ...current, ...draft.values }));
        setStep(draft.step ?? 0);
        if (draft.savedAt) setRestored(new Date(draft.savedAt));
      }
    } catch {
      localStorage.removeItem(storageKey);
    }
    loaded.current = true;
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ step, values, savedAt: Date.now() } satisfies Draft<T>));
    } catch { /* storage full or unavailable; the form still works in memory */ }
  }, [storageKey, step, values]);

  const clear = useCallback(() => {
    localStorage.removeItem(storageKey);
    setValues(initial);
    setStep(0);
    setRestored(null);
  }, [storageKey, initial]);

  const discardRestoreNotice = useCallback(() => setRestored(null), []);

  return { values, setValues, step, setStep, ready, restored, clear, discardRestoreNotice };
}

/**
 * Mirrors the current step into history so the browser back button steps backwards through
 * a wizard instead of leaving the service entirely.
 */
export function useStepHistory(step: number, setStep: (step: number) => void, ready: boolean) {
  const syncing = useRef(false);

  useEffect(() => {
    if (!ready) return;
    function onPop(event: PopStateEvent) {
      const target = (event.state as { wizardStep?: number } | null)?.wizardStep;
      if (typeof target === "number") {
        syncing.current = true;
        setStep(target);
      }
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [ready, setStep]);

  useEffect(() => {
    if (!ready) return;
    if (syncing.current) { syncing.current = false; return; }
    const current = (window.history.state as { wizardStep?: number } | null)?.wizardStep;
    if (current === step) return;
    window.history.pushState({ ...(window.history.state as object), wizardStep: step }, "");
  }, [ready, step]);
}
