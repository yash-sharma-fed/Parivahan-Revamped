"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, MessagesSquare, Send, Sparkles, X } from "lucide-react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { buttonVariants, Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale/locale-provider";
import { VoiceInput } from "./voice-input";
import { answerQuestion, type Answer } from "@/lib/assist/knowledge";

const suggestions = [
  "What does a learner’s licence cost?",
  "How long does an ownership transfer take?",
  "Which documents do I need?",
  "What is hypothecation?",
  "My application is stuck",
];

type Turn = { id: number; question: string; answer: Answer };

/**
 * Saathi. Answers from the same data the rest of the site runs on, so a fee it quotes is
 * the fee the service will actually charge in the citizen's selected state.
 *
 * Deliberately local and synchronous: it works with no network, which matters because this
 * is the surface someone reaches for when everything else has already failed them.
 */
export function AssistDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const { region, language } = useLocale();
  const thread = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => { if (!open) window.dispatchEvent(new CustomEvent("parivahan:assist-closed")); }, [open]);

  const ask = useCallback((raw: string) => {
    const question = raw.trim();
    if (question.length < 2) return;
    const answer = answerQuestion(question, region.code);
    nextId.current += 1;
    setTurns((current) => [...current, { id: nextId.current, question, answer }]);
    setQuery("");
  }, [region.code]);

  useEffect(() => {
    function openAssistant(event: Event) {
      const custom = event as CustomEvent<{ query?: string }>;
      setOpen(true);
      if (custom.detail?.query) ask(custom.detail.query);
    }
    window.addEventListener("parivahan:assist", openAssistant);
    return () => window.removeEventListener("parivahan:assist", openAssistant);
  }, [ask]);

  useEffect(() => {
    if (turns.length) thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: "smooth" });
  }, [turns]);

  function onSubmit(event: FormEvent) { event.preventDefault(); ask(query); }

  return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-[120] bg-blue-90/70 backdrop-blur-sm" />
    <Dialog.Content className="fixed inset-0 z-[121] flex overscroll-contain bg-surface sm:inset-5 sm:mx-auto sm:max-w-5xl sm:rounded-lg sm:shadow-3">
      <div className="hidden w-[34%] flex-col justify-between overflow-hidden bg-blue-90 p-8 text-white md:flex">
        <div>
          <span className="eyebrow text-blue-10">Saathi</span>
          <Dialog.Title className="mt-3 text-balance text-3xl font-bold">Ask in your own words</Dialog.Title>
          <Dialog.Description className="mt-4 text-pretty text-blue-10">
            Saathi answers from this site&rsquo;s own rules and service data, so every fee and duration it
            quotes is the one the service will actually apply in {region.name}.
          </Dialog.Description>
          <p className="mt-6 rounded border border-white/20 bg-white/10 p-4 text-sm text-blue-10">
            It never decides eligibility on its own. Rules do that, and it links you to the official
            source for anything it states.
          </p>
        </div>
        <Image src="/illustrations/assisted-mode.webp" alt="" aria-hidden="true" width={701} height={638} className="mx-auto w-36" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-start gap-3 border-b border-line px-5 py-4 sm:px-7">
          <div className="grid size-11 shrink-0 place-items-center rounded bg-blue-70 text-white"><MessagesSquare className="size-5" strokeWidth={1.75} aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="font-semibold text-ink">Saathi</p>
            <p className="text-sm text-ink-3">{region.name} · {language.native} · say it or type it</p>
          </div>
          <Dialog.Close className="ml-auto grid size-12 place-items-center rounded-sm text-ink-2 hover:bg-line-2" aria-label="Close Saathi">
            <X className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </Dialog.Close>
        </header>

        <div ref={thread} className="flex-1 overflow-y-auto p-5 sm:p-7" aria-live="polite">
          {turns.length === 0 && <div className="mx-auto max-w-2xl">
            <span className="grid size-12 place-items-center rounded-full bg-blue-10 text-blue-70"><Sparkles className="size-6" aria-hidden="true" /></span>
            <h2 className="mt-4 text-balance text-2xl font-bold">What would you like to know?</h2>
            <p className="mt-2 text-ink-2">
              Ask what something costs, how long it takes, which documents you need, or what a term means.
              You can also just describe what went wrong.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => <button
                key={suggestion}
                className="min-h-[46px] rounded-full border border-line bg-surface px-4 text-left text-sm text-ink-2 hover:border-blue-60 hover:bg-blue-05"
                onClick={() => ask(suggestion)}
              >{suggestion}</button>)}
            </div>
          </div>}

          <div className="mx-auto max-w-2xl space-y-6">
            {turns.map((turn) => <div key={turn.id} className="space-y-3">
              <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-blue-70 px-4 py-2.5 text-white">{turn.question}</p>
              <article className="rounded-lg rounded-bl-sm border border-line bg-bg p-5">
                <h3 className="text-lg font-bold">{turn.answer.heading}</h3>
                <p className="mt-2 text-pretty text-ink-2">{turn.answer.summary}</p>
                {turn.answer.points.length > 0 && <ul className="mt-4 space-y-2">
                  {turn.answer.points.map((point) => <li key={point} className="flex gap-2.5 text-sm">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-70" aria-hidden="true" />
                    <span>{point}</span>
                  </li>)}
                </ul>}
                {turn.answer.href && <Dialog.Close asChild>
                  <Link href={turn.answer.href} className={`${buttonVariants({ variant: "primary", size: "sm" })} mt-5`}>
                    {turn.answer.actionLabel}<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </Dialog.Close>}
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-xs text-ink-3">
                  <span>Official source:</span>
                  {turn.answer.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1">
                    {source.label}<ExternalLink className="size-3" aria-hidden="true" />
                  </a>)}
                </p>
              </article>
            </div>)}
          </div>
        </div>

        <form onSubmit={onSubmit} className="border-t border-line bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-7">
          <label htmlFor="assist-input" className="sr-only">Ask Saathi</label>
          <div className="mx-auto flex max-w-2xl gap-2 rounded border border-line bg-surface p-1.5 focus-within:border-blue-60 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[color:var(--focus)]">
            <input
              id="assist-input" name="assist-query" value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask anything about a transport service…"
              autoComplete="off" className="min-w-0 flex-1 border-0 bg-transparent px-3 py-2 outline-none"
            />
            <VoiceInput onTranscript={(text) => ask(text)} />
            <Button type="submit" size="icon" aria-label="Send question" disabled={query.trim().length < 2}>
              <Send className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
          <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-ink-3">
            Answers are generated from this prototype&rsquo;s own rule packs. No real government system is contacted.
          </p>
        </form>
      </div>
    </Dialog.Content>
  </Dialog.Portal></Dialog.Root>;
}
