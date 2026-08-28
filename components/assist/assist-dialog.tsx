"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Send, Sparkles, X } from "lucide-react";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { buttonVariants, Button } from "@/components/ui/button";
import { VoiceInput } from "./voice-input";
import type { AssistResult } from "@/lib/assist/fallback";

const suggestions = ["I sold my bike", "I need a learner’s licence", "A challan is not mine", "What is PUC?"];

async function readAssistResponse(response: Response): Promise<AssistResult> {
  const text = await response.text();
  const matches = [...text.matchAll(/event: result\ndata: (.+)/g)];
  const last = matches.at(-1)?.[1];
  if (!last) throw new Error("No assisted result");
  return JSON.parse(last) as AssistResult;
}

export function AssistDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) window.dispatchEvent(new CustomEvent("parivahan:assist-closed")); }, [open]);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AssistResult | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const submitQuery = useCallback(async (nextQuery: string) => {
    if (nextQuery.trim().length < 2) return;
    setQuery(nextQuery); setResult(null); setStatus("loading");
    try {
      const response = await fetch("/api/assist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: nextQuery }) });
      if (!response.ok) throw new Error("Request failed");
      setResult(await readAssistResponse(response)); setStatus("idle");
    } catch { setStatus("error"); }
  }, []);

  useEffect(() => {
    function openAssistant(event: Event) {
      const custom = event as CustomEvent<{ query?: string }>;
      setOpen(true);
      if (custom.detail?.query) void submitQuery(custom.detail.query);
    }
    window.addEventListener("parivahan:assist", openAssistant);
    return () => window.removeEventListener("parivahan:assist", openAssistant);
  }, [submitQuery]);

  function onSubmit(event: FormEvent) { event.preventDefault(); void submitQuery(query); }

  return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-[120] bg-blue-90/70 backdrop-blur-sm" />
    <Dialog.Content className="fixed inset-0 z-[121] flex overscroll-contain bg-surface sm:inset-5 sm:mx-auto sm:max-w-5xl sm:rounded-lg sm:shadow-3">
      <div className="hidden w-[36%] flex-col justify-between overflow-hidden bg-blue-90 p-8 text-white md:flex">
        <div><span className="eyebrow text-blue-10">Assisted Mode</span><Dialog.Title className="mt-3 text-balance text-3xl font-bold">Describe the situation, not the department</Dialog.Title><Dialog.Description className="mt-4 text-pretty text-blue-10">The assistant handles language and routing. The rules engine remains responsible for fees, eligibility, and deadlines.</Dialog.Description></div>
        <Image src="/illustrations/assisted-mode.webp" alt="" aria-hidden="true" width={701} height={638} className="mx-auto w-40" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-start gap-3 border-b border-line px-5 py-4 sm:px-7"><div className="grid size-11 shrink-0 place-items-center rounded bg-blue-10 text-blue-70"><Sparkles className="size-5" strokeWidth={1.75} aria-hidden="true" /></div><div className="min-w-0"><p className="font-semibold text-ink">Sathi</p><p className="text-sm text-ink-3">Say it or type it, in English or हिन्दी</p></div><Dialog.Close className="ml-auto grid size-12 place-items-center rounded-sm text-ink-2 hover:bg-line-2 " aria-label="Close assisted mode"><X className="size-6" strokeWidth={1.75} aria-hidden="true" /></Dialog.Close></header>
        <div className="flex-1 overflow-y-auto p-5 sm:p-7" aria-live="polite">
          {!result && status !== "loading" && <div className="mx-auto max-w-2xl"><h2 className="text-balance text-2xl font-bold">What Do You Need to Get Done?</h2><p className="mt-2 text-ink-2">Use everyday words. For example, say that you sold a bike or received the wrong challan.</p><div className="mt-6 flex flex-wrap gap-2">{suggestions.map((suggestion) => <button key={suggestion} className="min-h-[46px] rounded-full border border-line bg-surface px-4 text-left text-sm text-ink-2 hover:border-blue-60 hover:bg-blue-05" onClick={() => void submitQuery(suggestion)}>{suggestion}</button>)}</div></div>}
          {status === "loading" && <div className="mx-auto max-w-2xl rounded border border-blue-10 bg-blue-05 p-5"><p className="font-semibold">Finding the right service…</p><p className="mt-1 text-sm text-ink-2">Checking the service taxonomy without making an eligibility decision.</p></div>}
          {status === "error" && <div role="alert" className="mx-auto max-w-2xl rounded border border-red bg-red-10 p-5"><p className="font-bold text-red">The assistant could not respond</p><p className="mt-1 text-sm text-ink-2">Check the connection, then retry. All services remain available from the service directory.</p></div>}
          {result && <article className="mx-auto max-w-2xl"><span className="eyebrow text-blue-70">Best Match</span><h2 className="mt-2 text-balance text-2xl font-bold">{result.heading}</h2><p className="mt-3 text-pretty text-ink-2">{result.summary}</p><ol className="mt-6 space-y-3">{result.steps.map((step, index) => <li key={step} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-10 font-mono text-sm font-semibold text-blue-70">{index + 1}</span><span>{step}</span></li>)}</ol><Dialog.Close asChild><Link href={result.href} className={`${buttonVariants({ variant: "primary" })} mt-7`}>{result.actionLabel}<ArrowRight className="size-5" strokeWidth={1.75} aria-hidden="true" /></Link></Dialog.Close><p className="mt-4 text-xs text-ink-3">Response source: {result.source === "model" ? "language model, constrained to service taxonomy" : "deterministic offline fallback"}.</p></article>}
        </div>
        <form onSubmit={onSubmit} className="border-t border-line bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-7"><label htmlFor="assist-input" className="sr-only">Describe what you need</label><div className="mx-auto flex max-w-2xl gap-2 rounded border border-line bg-surface p-1.5 focus-within:border-blue-60 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[color:var(--focus)]"><input id="assist-input" name="assist-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Describe what happened…" autoComplete="off" className="min-w-0 flex-1 border-0 bg-transparent px-3 py-2 outline-none" /><VoiceInput onTranscript={(text) => { setQuery(text); void submitQuery(text); }} /><Button type="submit" size="icon" aria-label="Send request" disabled={status === "loading" || query.trim().length < 2}><Send className="size-5" strokeWidth={1.75} aria-hidden="true" /></Button></div></form>
      </div>
    </Dialog.Content>
  </Dialog.Portal></Dialog.Root>;
}
