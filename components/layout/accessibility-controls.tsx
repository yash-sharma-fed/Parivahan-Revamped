"use client";

import { Contrast, Languages, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale/locale-provider";

type FontSize = "small" | "default" | "large";
export function AccessibilityControls() {
  const { language } = useLocale();
  const [fontSize, setFontSize] = useState<FontSize>("default");
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    const savedSize = localStorage.getItem("parivahan-font-size") as FontSize | null;
    if (savedSize) setFontSize(savedSize);
    setContrast(localStorage.getItem("parivahan-contrast") === "true");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
    document.documentElement.dataset.contrast = String(contrast);
    localStorage.setItem("parivahan-font-size", fontSize);
    localStorage.setItem("parivahan-contrast", String(contrast));
  }, [fontSize, contrast]);
  return <div className="ml-auto flex items-center gap-1" aria-label="Accessibility controls">
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("parivahan:region", { detail: { stage: "language" } }))}
      className="utility-button"
      aria-haspopup="dialog"
      aria-label={`Change language. Currently ${language.english}. Opens the state and language chooser.`}
    ><Languages className="size-4" strokeWidth={1.75} aria-hidden="true" /><span className="hidden sm:inline">{language.native}</span></button>
    <button className="utility-icon" aria-label="Decrease text size" aria-pressed={fontSize === "small"} onClick={() => setFontSize("small")}><Minus className="size-3.5" aria-hidden="true" />A</button>
    <button className="utility-icon" aria-label="Use default text size" aria-pressed={fontSize === "default"} onClick={() => setFontSize("default")}>A</button>
    <button className="utility-icon" aria-label="Increase text size" aria-pressed={fontSize === "large"} onClick={() => setFontSize("large")}>A<Plus className="size-3.5" aria-hidden="true" /></button>
    <button className="utility-icon" aria-label="Toggle high contrast" aria-pressed={contrast} onClick={() => setContrast((value) => !value)}><Contrast className="size-4" strokeWidth={1.75} aria-hidden="true" /></button>
  </div>;
}
