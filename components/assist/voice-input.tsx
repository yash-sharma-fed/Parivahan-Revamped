"use client";

import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

// reason: the Web Speech API is not in the DOM lib and vendor-prefixed in Chromium.
type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

/**
 * Dictation for the assistant. A large share of citizens who struggle most with the
 * existing portal are slow typists in English, and describing a problem out loud in Hindi
 * is far easier than spelling it. Browser-native, so nothing is uploaded anywhere.
 *
 * Renders nothing at all when the browser has no speech recognition, rather than showing
 * a button that silently fails.
 */
export function VoiceInput({ lang = "en-IN", onTranscript }: { lang?: string; onTranscript: (text: string) => void }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognition = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Recognition) return;
    setSupported(true);
    const instance = new Recognition();
    instance.continuous = false;
    instance.interimResults = false;
    recognition.current = instance;
    return () => { try { instance.stop(); } catch { /* already stopped */ } };
  }, []);

  function toggle() {
    const instance = recognition.current;
    if (!instance) return;
    if (listening) { instance.stop(); setListening(false); return; }

    instance.lang = lang;
    instance.onresult = (event) => {
      const transcript = Array.from({ length: event.results.length }, (_, index) => event.results[index]?.[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) onTranscript(transcript);
    };
    instance.onerror = () => setListening(false);
    instance.onend = () => setListening(false);
    try { instance.start(); setListening(true); } catch { setListening(false); }
  }

  if (!supported) return null;

  return <button
    type="button"
    onClick={toggle}
    aria-pressed={listening}
    aria-label={listening ? "Stop dictation" : "Describe it out loud instead of typing"}
    className={cn(
      "grid size-12 shrink-0 place-items-center rounded-sm border transition-colors",
      listening ? "border-red bg-red text-white" : "border-line bg-surface text-ink-2 hover:border-blue-60 hover:text-blue-70",
    )}
  >
    {listening
      ? <><Square className="size-4 fill-current" aria-hidden="true" /><span className="sr-only">Listening</span></>
      : <Mic className="size-5" strokeWidth={1.75} aria-hidden="true" />}
    {listening && <span className="absolute -z-10 size-12 animate-ping rounded-sm bg-red/40 motion-reduce:animate-none" aria-hidden="true" />}
  </button>;
}
