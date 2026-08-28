import { ExternalLink, HeartHandshake, MapPin, PhoneCall, ShieldPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Counter } from "./counter";
import { CorridorMap } from "./corridor-map";
import { helplines, landmarks, networkStats, protections, sources } from "@/lib/facts";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/**
 * Grounds the prototype in the real network it redesigns. Framed around what has been
 * built and what a citizen is covered for, with every figure sourced and linked.
 */
export function NetworkStats() {
  return <section className="relative isolate overflow-hidden border-y border-line bg-blue-90 text-white">
    <Image src="/infra/interchange.webp" alt="" aria-hidden="true" fill sizes="100vw" className="-z-10 object-cover object-center" />
    <div
      className="absolute inset-0 -z-10"
      style={{ background: "linear-gradient(to bottom, rgba(6,42,84,.62) 0%, rgba(6,42,84,.9) 30%, rgba(6,42,84,.97) 58%, rgba(6,42,84,1) 100%)" }}
    />

    <div className="page-wrap section-space">
      <div className="max-w-3xl">
        <span className="eyebrow text-blue-10">The System Underneath</span>
        <h2 className="mt-2 text-balance text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1]">
          One of the largest road networks on earth
        </h2>
        <p className="mt-4 text-pretty text-lg text-blue-10">
          These are published national figures, not prototype data. The services in this redesign are
          shaped around the scale of what has already been built.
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

      <h3 className="mt-12 text-xl font-bold">Corridors that changed the map</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {landmarks.map((item) => <li key={item.id} className="group overflow-hidden rounded-lg border border-white/20 bg-white/5">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span className="absolute left-3 top-3 rounded bg-blue-90/85 px-2 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white">
              Illustration
            </span>
          </div>
          <div className="p-5">
            <p className="text-2xl font-bold">{item.headline}</p>
            <p className="mt-1 font-semibold">{item.name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-blue-10">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />{item.location}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-blue-10">{item.detail}</p>
          </div>
        </li>)}
      </ul>

      <h3 className="mt-12 text-xl font-bold">Trace a corridor</h3>
      <p className="mt-1 max-w-2xl text-sm text-blue-10">Pick a highway to see where it runs, how long it is, and when it opened. Switch to your state to see only the corridors that serve you.</p>
      <div className="mt-5"><CorridorMap /></div>

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-lg border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
          <p className="flex items-center gap-2 font-semibold"><ShieldPlus className="size-5 text-[#7FD8A8]" aria-hidden="true" />PM-RAHAT cover</p>
          <p className="mt-2 text-3xl font-bold">{inr.format(protections.rahatCover)}</p>
          <p className="mt-1 text-sm text-blue-10">
            Cashless treatment for up to {protections.rahatDays} days at a designated hospital, for anyone
            hurt on an Indian road.
          </p>
          <Link href="/sos" className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-white px-4 font-semibold text-blue-80 no-underline hover:bg-blue-10">
            Open the Golden Hour card
          </Link>
        </div>
        <div className="rounded-lg border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
          <p className="flex items-center gap-2 font-semibold"><HeartHandshake className="size-5 text-[#FFCB70]" aria-hidden="true" />Rah-Veer reward</p>
          <p className="mt-2 text-3xl font-bold">{inr.format(protections.rahVeerReward)}</p>
          <p className="mt-1 text-sm text-blue-10">
            For a bystander who helps someone reach hospital within the first {protections.goldenHourMinutes} minutes,
            with legal protection for stopping to help.
          </p>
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
          <span className="w-full text-blue-10/80">Photographs are illustrations, not images of the named projects.</span>
        </p>
      </div>
    </div>
  </section>;
}
