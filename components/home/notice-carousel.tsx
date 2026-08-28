"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";

const notices = [
  { title:"Learner test slots released", copy:"Online learner test appointments are available through 5 September 2026.", date:"28 Aug 2026" },
  { title:"PM-RAHAT is active nationwide", copy:"Eligible road accident treatment is cashless up to ₹1.5 lakh for up to 7 days at designated hospitals.", date:"12 Aug 2026" },
  { title:"Check challan evidence first", copy:"Compare the vehicle, time, location, and camera image before choosing a resolution.", date:"08 Aug 2026" },
];

export function NoticeCarousel() {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const startX=useRef<number|null>(null);
  const next=useCallback(()=>setIndex((value)=>(value+1)%notices.length),[]);
  useEffect(()=>{if(paused)return;const timer=window.setInterval(next,6000);return()=>window.clearInterval(timer);},[paused,next]);
  const notice=notices[index];
  return <section className="flex min-h-[210px] flex-col rounded-lg border border-line bg-surface p-5 shadow-2" aria-roledescription="carousel" aria-label="Government service notices" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={(event)=>{if(!event.currentTarget.contains(event.relatedTarget))setPaused(false);}} onTouchStart={(event)=>{startX.current=event.touches[0]?.clientX??null;}} onTouchEnd={(event)=>{if(startX.current===null)return;const delta=(event.changedTouches[0]?.clientX??startX.current)-startX.current;if(Math.abs(delta)>45)setIndex((value)=>(value+(delta<0?1:-1)+notices.length)%notices.length);startX.current=null;}}>
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-ink-3"><Bell className="size-4 text-blue-70" strokeWidth={1.75} aria-hidden="true" />Service Notice</div>
    <div className="mt-4" aria-live="polite"><p className="font-semibold text-ink">{notice.title}</p><p className="mt-2 text-sm text-ink-2">{notice.copy}</p><p className="mono mt-3 text-xs text-ink-3">{notice.date}</p></div>
    <div className="mt-auto flex items-center pt-4">{notices.map((item,itemIndex)=><button key={item.title} className="group grid size-6 shrink-0 place-items-center" onClick={()=>setIndex(itemIndex)} aria-label={`Show notice ${itemIndex+1}: ${item.title}`} aria-current={itemIndex===index?"true":undefined}><span className={`block h-2 rounded-full transition-[width,background-color] ${itemIndex===index?"w-5 bg-blue-70":"w-2 bg-line group-hover:bg-blue-60"}`} /></button>)}<button className="ml-auto min-h-[46px] text-xs font-semibold text-blue-70" onClick={()=>setPaused((value)=>!value)} aria-pressed={paused}>{paused?"Resume notices":"Pause notices"}</button></div>
  </section>;
}
