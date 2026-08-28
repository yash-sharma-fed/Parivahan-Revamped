"use client";

import { Building2, CalendarDays, IndianRupee, MapPin } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";
import { HeroCarousel } from "./hero-carousel";
import { HeroSearch } from "./hero-search";

const stateProfiles = {
  DL: {
    office: "Mall Road Zonal Office",
    series: "DL01",
    learnerFee: "₹200",
    nextSlot: "30 Aug, 10:20 AM",
  },
  KA: {
    office: "Bengaluru South RTO",
    series: "KA05",
    learnerFee: "₹200",
    nextSlot: "31 Aug, 9:40 AM",
  },
} as const;

type EncodedStateCode = keyof typeof stateProfiles;

export function NationalHero() {
  const locale = useLocale();
  const encodedCode: EncodedStateCode | null = locale.regionCode === "DL" || locale.regionCode === "KA" ? locale.regionCode : null;
  const profile = encodedCode ? stateProfiles[encodedCode] : {
    office: `${locale.region.name} registering authority`,
    series: locale.region.code,
    learnerFee: "See service",
    nextSlot: "Choose a service",
  };

  return <section className="relative overflow-hidden bg-gradient-to-br from-blue-90 via-blue-80 to-blue-60 pb-24 pt-10 text-white sm:pt-14">
    <div className="page-wrap grid items-center gap-8 lg:min-h-[31rem] lg:grid-cols-[1fr_minmax(24rem,.82fr)]">
      <div className="relative z-10">
        <p className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white">
          <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Services shown for {locale.region.name}
        </p>
        <h1 className="mt-5 max-w-[19ch] text-balance text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08]">Welcome to Parivahan Sewa</h1>
        <p className="mt-4 max-w-xl text-pretty text-base text-blue-10 sm:text-lg">Licence, vehicle, challan, and emergency services for every state, organised around what you need to do.</p>
        <div className="mt-7"><HeroSearch /></div>
        <div className="mt-6 grid max-w-3xl gap-2 sm:grid-cols-3" aria-label={`${locale.region.name} service data`}>
          <StateFact icon={Building2} label="Local office" value={profile.office} meta={`${profile.series} series`} />
          <StateFact icon={IndianRupee} label="Learner fee" value={profile.learnerFee} meta="1 vehicle class" />
          <StateFact icon={CalendarDays} label="Next online slot" value={profile.nextSlot} meta="Prototype availability" />
        </div>
      </div>
      <HeroCarousel />
    </div>
  </section>;
}

function StateFact({ icon: Icon, label, value, meta }: { icon: typeof MapPin; label: string; value: string; meta: string }) {
  return <div className="flex min-h-[76px] items-start gap-3 rounded-sm border border-white/20 bg-white/10 p-3">
    <Icon className="mt-0.5 size-5 shrink-0 text-blue-10" strokeWidth={1.75} aria-hidden="true" />
    <div className="min-w-0">
      <p className="text-[0.68rem] font-semibold text-blue-10">{label}</p>
      <p className="truncate text-sm font-semibold text-white">{value}</p>
      <p className="text-[0.68rem] text-blue-10/80">{meta}</p>
    </div>
  </div>;
}
