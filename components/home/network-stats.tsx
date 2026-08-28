import { AlertTriangle, ExternalLink, HeartHandshake, PhoneCall, ShieldPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Counter } from "./counter";
import { helplines, networkStats, safetyFacts, sources } from "@/lib/facts";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-IN");

/**
 * Grounds the prototype in the real system it redesigns: the scale of the network on one
 * side, the reason the emergency features exist on the other. Every figure is sourced and
 * linked, which is the difference between a credible civic page and decorative counters.
 */
export function NetworkStats() {
  return <section className="relative isolate overflow-hidden border-y border-line bg-blue-90 text-white">
    <Image
      src="/banners/interchange.webp"
      alt=""
      aria-hidden="true"
      fill
      sizes="100vw"
      className="-z-10 object-cover object-center"
    />
    {/* Two-stop scrim: the interchange stays visible at the top, text stays readable below. */}
    <div
      className="absolute inset-0 -z-10"
      style={{ background: "linear-gradient(to bottom, rgba(6,42,84,.55) 0%, rgba(6,42,84,.86) 34%, rgba(6,42,84,.96) 62%, rgba(6,42,84,.99) 100%)" }}
    />

    <div className="page-wrap section-space">
      <div className="max-w-3xl">
        <span className="eyebrow text-blue-10">The System Underneath</span>
        <h2 className="mt-2 text-balance text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1]">One of the largest road networks on earth</h2>
        <p className="mt-4 text-pretty text-lg text-blue-10">
          These are published national figures, not prototype data. They are the reason the services in this
          redesign are shaped the way they are.
        </p>
      </div>

      <dl className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {/* dt first in the DOM so it reads as "term, then value"; flex order puts the
            number on top visually without reordering it for a screen reader. */}
        {networkStats.map((stat) => <div key={stat.id} className="flex flex-col border-t-2 border-white/25 pt-4">
          <dt className="order-2 mt-3 font-semibold">{stat.label}</dt>
          <dd className="order-1 text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-none">
            <Counter value={stat.value} decimals={stat.decimals} prefix={stat.prefix} unit={stat.unit} />
          </dd>
          <dd className="order-3 mt-1 text-sm text-blue-10">{stat.detail}</dd>
        </div>)}
      </dl>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
        <div className="rounded-lg border border-red/60 bg-[#2A1418]/95 p-6 shadow-3 backdrop-blur-sm sm:p-7">
          <p className="eyebrow flex items-center gap-2 text-[#FF9E93]"><AlertTriangle className="size-4" aria-hidden="true" />Why Golden Hour Exists</p>
          <p className="mt-3 text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-none">
            <Counter value={safetyFacts.deaths2024} /> <span className="text-base font-semibold text-[#FFC9C2]">road deaths in 2024</span>
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F3D7D4]">
            Across {num.format(safetyFacts.accidents2024)} recorded crashes, about {safetyFacts.deathsPerDay} people
            died every day, and over-speeding was a factor in roughly {safetyFacts.overSpeedingShare}% of them. A
            bystander at the roadside is usually the only person present in the first hour.
          </p>
          <Link href="/sos" className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-white px-4 font-semibold text-[#2A1418] no-underline hover:bg-blue-10">
            See the Golden Hour card
          </Link>
        </div>

        <div className="grid gap-4">
          <div className="rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 font-semibold"><ShieldPlus className="size-5 text-[#7FD8A8]" aria-hidden="true" />PM-RAHAT</p>
            <p className="mt-2 text-2xl font-bold">{inr.format(safetyFacts.rahatCover)}</p>
            <p className="mt-1 text-sm text-blue-10">Cashless treatment for up to {safetyFacts.rahatDays} days at a designated hospital.</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 font-semibold"><HeartHandshake className="size-5 text-[#FFCB70]" aria-hidden="true" />Rah-Veer</p>
            <p className="mt-2 text-2xl font-bold">{inr.format(safetyFacts.rahVeerReward)}</p>
            <p className="mt-1 text-sm text-blue-10">For a bystander who saves a life within the first {safetyFacts.goldenHourMinutes} minutes.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/20 pt-5">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {helplines.map((line) => <a key={line.number} href={`tel:${line.number}`} className="group inline-flex items-center gap-2 text-white no-underline">
            <PhoneCall className="size-4 text-[#7FD8A8]" aria-hidden="true" />
            <span className="mono text-lg font-bold group-hover:underline">{line.number}</span>
            <span className="text-sm text-blue-10">{line.label}</span>
          </a>)}
        </div>
        <p className="ml-auto flex flex-wrap items-center gap-2 text-xs text-blue-10">
          <span>Figures published by</span>
          {sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-white underline">
            {source.label}<ExternalLink className="size-3" aria-hidden="true" />
          </a>)}
        </p>
      </div>
    </div>
  </section>;
}
