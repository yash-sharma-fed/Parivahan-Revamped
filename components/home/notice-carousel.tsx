"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, MapPin } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";

const notices = {
  KA: [
    { title:"Karnataka learner slots released", copy:"Online learner test appointments at participating Bengaluru centres are available through 5 September.", date:"29 Aug 2026" },
    { title:"Sakala clock shown on applications", copy:"Eligible Karnataka service threads now show the due date, escalation authority, and filing reference together.", date:"26 Aug 2026" },
    { title:"PUC fee shown before booking", copy:"Karnataka service data shows ₹65 for a motorcycle and ₹90 for a car before a centre is selected.", date:"22 Aug 2026" },
  ],
  DL: [
    { title:"Delhi learner slots released", copy:"Online learner test appointments are available through 4 September for Delhi’s encoded service view.", date:"29 Aug 2026" },
    { title:"Zonal office shown from registration", copy:"A DL01 record now confirms Mall Road before fees, forms, and expected review time are shown.", date:"25 Aug 2026" },
    { title:"Check challan evidence first", copy:"Compare the vehicle, time, location, and camera image before choosing payment or virtual court.", date:"21 Aug 2026" },
  ],
  GEN: [
    { title:"Central service guidance is active", copy:"This state uses central fees and generic lead times wherever a dedicated rule pack is not encoded.", date:"29 Aug 2026" },
    { title:"Detailed state rules are clearly marked", copy:"Delhi and Karnataka use complete encoded rule packs. Other states show central guidance where local data is not yet encoded.", date:"28 Aug 2026" },
    { title:"Check challan evidence first", copy:"Compare the vehicle, time, location, and camera image before choosing payment or virtual court.", date:"21 Aug 2026" },
  ],
} as const;

export function NoticeCarousel() {
  const { region } = useLocale();
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const startX=useRef<number|null>(null);
  const cityCode = region.code === "DL" || region.code === "KA" ? region.code : "GEN";
  const cityNotices = notices[cityCode];
  const next=useCallback(()=>setIndex((value)=>(value+1)%cityNotices.length),[cityNotices.length]);
  useEffect(()=>{if(paused)return;const timer=window.setInterval(next,6000);return()=>window.clearInterval(timer);},[paused,next]);
  const notice=cityNotices[index] ?? cityNotices[0];
  const locationLabel = region.name;
  return <section className="grid h-full min-h-[210px] overflow-hidden rounded-lg border border-line bg-surface shadow-2 sm:grid-cols-[minmax(10rem,.65fr)_minmax(0,1.65fr)]" aria-roledescription="carousel" aria-label={`${locationLabel} service notices`} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={(event)=>{if(!event.currentTarget.contains(event.relatedTarget))setPaused(false);}} onTouchStart={(event)=>{startX.current=event.touches[0]?.clientX??null;}} onTouchEnd={(event)=>{if(startX.current===null)return;const delta=(event.changedTouches[0]?.clientX??startX.current)-startX.current;if(Math.abs(delta)>45)setIndex((value)=>(value+(delta<0?1:-1)+cityNotices.length)%cityNotices.length);startX.current=null;}}>
    <div className="flex flex-col justify-between bg-blue-05 p-5">
      <div><span className="grid size-11 place-items-center rounded bg-blue-10 text-blue-70"><Bell className="size-5" strokeWidth={1.75} aria-hidden="true" /></span><h2 className="mt-4 text-lg font-semibold text-ink">Service notices</h2><p className="mt-1 flex items-center gap-1.5 text-sm text-ink-2"><MapPin className="size-4" aria-hidden="true" />{locationLabel} view</p></div>
      <p className="mt-4 text-xs text-ink-3">Only changes with a practical consequence are shown here.</p>
    </div>
    <div className="flex min-w-0 flex-col p-5 sm:p-6">
      <div aria-live="polite"><p className="text-lg font-semibold text-ink">{notice.title}</p><p className="mt-2 max-w-2xl text-sm text-ink-2">{notice.copy}</p><p className="mono mt-3 text-xs text-ink-3">{notice.date}</p></div>
      <div className="mt-auto flex items-center pt-3">{cityNotices.map((item,itemIndex)=><button key={item.title} className="group grid size-12 shrink-0 place-items-center" onClick={()=>setIndex(itemIndex)} aria-label={`Show notice ${itemIndex+1}: ${item.title}`} aria-current={itemIndex===index?"true":undefined}><span className={`block h-2 rounded-full transition-[width,background-color] ${itemIndex===index?"w-5 bg-blue-70":"w-2 bg-line group-hover:bg-blue-60"}`} /></button>)}<button className="ml-auto min-h-[46px] px-2 text-xs font-semibold text-blue-70" onClick={()=>setPaused((value)=>!value)} aria-pressed={paused}>{paused?"Resume notices":"Pause notices"}</button></div>
    </div>
  </section>;
}
