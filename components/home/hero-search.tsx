"use client";

import { FormEvent, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = ["Learner’s licence", "A challan I did not commit", "I sold my bike", "What is PUC?"];
export function HeroSearch() {
  const [query, setQuery] = useState("");
  // Always actionable: an empty submit opens assisted mode on its own suggestions rather
  // than presenting a dead primary button on first paint.
  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    window.dispatchEvent(new CustomEvent("parivahan:assist", trimmed.length >= 2 ? { detail: { query: trimmed } } : undefined));
  }
  return <div>
    <form onSubmit={submit} className="flex max-w-3xl flex-col gap-2 sm:flex-row"><label className="sr-only" htmlFor="service-search">Describe what you need to do</label><div className="flex min-h-14 flex-1 items-center gap-3 rounded bg-surface px-4 shadow-2 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[color:var(--focus)]"><Search className="size-5 text-ink-3" strokeWidth={1.75} aria-hidden="true" /><input id="service-search" name="service-search" value={query} onChange={(event)=>setQuery(event.target.value)} autoComplete="off" placeholder="For example, I sold my bike…" className="min-w-0 flex-1 border-0 bg-transparent py-3 text-ink outline-none" /></div><Button type="submit" size="lg" variant="hero"><Search className="size-5" strokeWidth={2.25} aria-hidden="true" />Find the Service</Button></form>
    <div className="mt-3 flex min-h-[46px] flex-wrap gap-2" aria-label="Suggested searches">{suggestions.map((item)=><button key={item} className="min-h-[46px] rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white hover:bg-white/20" onClick={()=>{setQuery(item);window.dispatchEvent(new CustomEvent("parivahan:assist",{detail:{query:item}}));}}>{item}</button>)}</div>
  </div>;
}
