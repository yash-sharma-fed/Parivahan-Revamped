"use client";

import Link from "next/link";
import { CheckCircle2, ChevronDown, LogIn, LogOut, RotateCcw, UserRound, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { personas } from "@/lib/personas";
import { cn } from "@/lib/utils/cn";

function initials(name: string) {
  return name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

/**
 * Header account control. Signed out it is a plain sign-in link; signed in it exposes the
 * active demo citizen and lets a reviewer switch scenarios without clearing site data.
 */
export function AccountMenu() {
  const { signedIn, persona, switchPersona, signOut, resetDemo } = useDemoState();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) { if (!wrap.current?.contains(event.target as Node)) setOpen(false); }
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!signedIn) {
    return <Link href="/login" className={cn(buttonVariants({ variant: "quiet", size: "sm" }), "border-white bg-white text-blue-80")}>
      <LogIn className="size-4" strokeWidth={1.75} aria-hidden="true" />Sign In
    </Link>;
  }

  return <div className="relative" ref={wrap}>
    <button
      className="flex min-h-[46px] items-center gap-2 rounded-sm bg-white px-3 text-sm font-semibold text-blue-80"
      aria-expanded={open}
      aria-haspopup="menu"
      onClick={() => setOpen((value) => !value)}
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-70 text-[0.68rem] font-bold text-white" aria-hidden="true">{initials(persona.displayName)}</span>
      <span className="hidden max-w-[9rem] truncate lg:block">{persona.displayName}</span>
      <ChevronDown className="size-4" aria-hidden="true" />
    </button>
    {open && <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-[19rem] rounded border border-line bg-surface p-2 text-ink shadow-3">
      <div className="flex items-center gap-3 rounded-sm bg-blue-05 p-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-70 text-sm font-bold text-white" aria-hidden="true">{initials(persona.displayName)}</span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{persona.displayName}</p>
          <p className="mono truncate text-xs text-ink-3">{persona.vehicle.registrationNumber}</p>
        </div>
      </div>
      <Link href="/account" role="menuitem" onClick={() => setOpen(false)} className="mt-1 flex min-h-[46px] items-center gap-2 rounded-sm px-3 text-sm font-medium text-ink no-underline hover:bg-blue-05">
        <UserRound className="size-4 text-blue-70" aria-hidden="true" />Garage and documents
      </Link>
      <p className="mt-2 flex items-center gap-2 px-3 pb-1 pt-2 text-[0.68rem] font-bold uppercase tracking-[.1em] text-ink-3">
        <Users className="size-3.5" aria-hidden="true" />Switch demo citizen
      </p>
      {personas.map((item) => {
        const active = item.id === persona.id;
        return <button
          key={item.id}
          role="menuitemradio"
          aria-checked={active}
          onClick={() => { switchPersona(item.id); setOpen(false); }}
          className={cn("flex w-full min-h-[52px] items-start gap-2 rounded-sm px-3 py-2 text-left hover:bg-blue-05", active && "bg-blue-05")}
        >
          <CheckCircle2 className={cn("mt-0.5 size-4 shrink-0", active ? "text-green" : "text-transparent")} aria-hidden="true" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{item.displayName}</span>
            <span className="block text-xs text-ink-2">{item.scenario}</span>
          </span>
        </button>;
      })}
      <div className="mt-2 flex gap-1 border-t border-line pt-2">
        <button role="menuitem" onClick={() => { resetDemo(); setOpen(false); }} className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm px-3 text-sm font-semibold text-ink-2 hover:bg-blue-05">
          <RotateCcw className="size-4" aria-hidden="true" />Reset demo
        </button>
        <button role="menuitem" onClick={() => { signOut(); setOpen(false); }} className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm px-3 text-sm font-semibold text-red hover:bg-red-10">
          <LogOut className="size-4" aria-hidden="true" />Sign out
        </button>
      </div>
    </div>}
  </div>;
}
