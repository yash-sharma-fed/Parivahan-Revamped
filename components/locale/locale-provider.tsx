"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getLanguage, getRegion, nearestRegion, type Language, type Region } from "@/lib/locale/regions";

type LocaleState = { regionCode: string; languageCode: string; source: "default" | "network" | "device" | "chosen" };
type LocaleValue = LocaleState & {
  region: Region;
  language: Language;
  setRegion: (code: string) => void;
  setLanguage: (code: string) => void;
  choose: (regionCode: string, languageCode: string) => void;
  detectPreciseLocation: () => Promise<"ok" | "denied" | "unsupported">;
};

const STORAGE_KEY = "parivahan-locale";
const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children, initialRegion }: { children: React.ReactNode; initialRegion?: string | null }) {
  const [state, setState] = useState<LocaleState>({
    regionCode: initialRegion ?? "KA",
    languageCode: "en",
    source: initialRegion ? "network" : "default",
  });

  // A saved choice always beats what the network suggested.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Partial<LocaleState>;
      if (parsed.regionCode) {
        setState({ regionCode: parsed.regionCode, languageCode: parsed.languageCode ?? "en", source: "chosen" });
      }
    } catch { localStorage.removeItem(STORAGE_KEY); }
  }, []);

  const persist = useCallback((next: LocaleState) => {
    setState(next);
    if (next.source === "chosen" || next.source === "device") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ regionCode: next.regionCode, languageCode: next.languageCode }));
    }
    document.cookie = `parivahan-region=${next.regionCode}; Path=/; Max-Age=2592000; SameSite=Lax`;
    document.documentElement.lang = next.languageCode;
  }, []);

  useEffect(() => { document.documentElement.lang = state.languageCode; }, [state.languageCode]);

  const value = useMemo<LocaleValue>(() => ({
    ...state,
    region: getRegion(state.regionCode),
    language: getLanguage(state.languageCode),
    setRegion: (code) => persist({ ...state, regionCode: code, source: "chosen" }),
    setLanguage: (code) => persist({ ...state, languageCode: code, source: "chosen" }),
    choose: (regionCode, languageCode) => persist({ regionCode, languageCode, source: "chosen" }),
    // Only ever called from an explicit button press, so the browser prompt is user-initiated.
    detectPreciseLocation: () => new Promise((resolve) => {
      if (!navigator.geolocation) { resolve("unsupported"); return; }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const code = nearestRegion(position.coords.latitude, position.coords.longitude);
          persist({ regionCode: code, languageCode: state.languageCode, source: "device" });
          resolve("ok");
        },
        () => resolve("denied"),
        { timeout: 8000, maximumAge: 600_000 },
      );
    }),
  }), [state, persist]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside LocaleProvider");
  return value;
}
