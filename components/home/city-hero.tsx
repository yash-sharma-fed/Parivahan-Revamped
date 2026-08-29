"use client";

import { MapPin } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";
import { HeroCarousel } from "./hero-carousel";
import { HeroSearch } from "./hero-search";

export function NationalHero() {
  const locale = useLocale();

  return <section className="relative overflow-hidden bg-gradient-to-br from-blue-90 via-blue-80 to-blue-60 pb-24 pt-12 text-white sm:pt-16">
    <div className="page-wrap grid items-center gap-10 lg:min-h-[29rem] lg:grid-cols-[1fr_minmax(24rem,.82fr)]">
      <div className="relative z-10">
        <p className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white">
          <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Services shown for {locale.region.name}
        </p>
        <h1 className="mt-5 max-w-[19ch] text-balance text-[clamp(2.1rem,5vw,3.5rem)] font-semibold leading-[1.08]">Welcome to Parivahan Sewa</h1>
        <p className="mt-4 max-w-xl text-pretty text-base text-blue-10 sm:text-lg">License, vehicle, challan, and emergency services for every state, organised around what you need to do.</p>
        <div className="mt-7"><HeroSearch /></div>
      </div>
      <HeroCarousel />
    </div>
  </section>;
}
