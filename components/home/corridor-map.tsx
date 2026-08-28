"use client";

import Image from "next/image";
import { CalendarDays, MapPin, Route } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale/locale-provider";
import { cities, cityById, corridors, corridorsForState, type Corridor } from "@/lib/highways";
import { cn } from "@/lib/utils/cn";

const PALETTE = ["#7FD8A8", "#FFCB70", "#8FC0F0", "#F09A8C", "#C9A7F0", "#7FD8D8"];

function pathFor(corridor: Corridor) {
  return corridor.path
    .map((id) => cityById(id))
    .filter((city): city is NonNullable<typeof city> => Boolean(city))
    .map((city, index) => `${index === 0 ? "M" : "L"}${city.x} ${city.y}`)
    .join(" ");
}

/**
 * Schematic corridor network. Cities sit on a stylised grid and highways are drawn as
 * polylines between them, so the picture reads as the country without drawing a single
 * border. Selecting a corridor reveals its detail and photograph.
 *
 * The whole thing is inline SVG plus one image loaded only for the selected corridor, so it
 * costs a few kilobytes rather than a geographic dataset.
 */
export function CorridorMap() {
  const { region } = useLocale();
  const [selectedId, setSelectedId] = useState<string>(corridors[0]!.id);
  const [scope, setScope] = useState<"all" | "state">("all");

  const inState = useMemo(() => corridorsForState(region.code), [region.code]);
  const visible = scope === "state" && inState.length > 0 ? inState : corridors;
  const selected = visible.find((corridor) => corridor.id === selectedId) ?? visible[0]!;

  const shownCities = useMemo(() => {
    const ids = new Set(visible.flatMap((corridor) => corridor.path));
    return cities.filter((city) => ids.has(city.id));
  }, [visible]);

  return <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
    <div className="rounded-lg border border-white/20 bg-white/5 p-4">
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          onClick={() => setScope("all")}
          aria-pressed={scope === "all"}
          className={cn("min-h-[42px] rounded-full px-4 text-sm font-semibold", scope === "all" ? "bg-white text-blue-80" : "border border-white/40 text-white hover:bg-white/10")}
        >All India</button>
        <button
          onClick={() => setScope("state")}
          aria-pressed={scope === "state"}
          disabled={inState.length === 0}
          className={cn("min-h-[42px] rounded-full px-4 text-sm font-semibold disabled:opacity-40", scope === "state" ? "bg-white text-blue-80" : "border border-white/40 text-white hover:bg-white/10")}
        >
          {region.name}{inState.length > 0 ? ` · ${inState.length}` : " · none encoded"}
        </button>
      </div>

      <svg viewBox="-6 -4 112 140" className="block w-full" role="img" aria-label={`Schematic network of ${visible.length} major road corridors. Not a geographic map.`}>
        {visible.map((corridor, index) => {
          const active = corridor.id === selected.id;
          return <path
            key={corridor.id}
            d={pathFor(corridor)}
            fill="none"
            stroke={PALETTE[index % PALETTE.length]}
            strokeWidth={active ? 2.2 : 1.1}
            strokeOpacity={active ? 1 : 0.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />;
        })}

        {shownCities.map((city) => {
          const onRoute = selected.path.includes(city.id);
          return <g key={city.id}>
            <circle cx={city.x} cy={city.y} r={onRoute ? 1.9 : 1.2} fill={onRoute ? "#FFFFFF" : "#8FA3BE"} />
            {onRoute && <text x={city.x + 3} y={city.y + 1.2} fontSize="3.1" fill="#E8F1FC" fontWeight="600">{city.name}</text>}
          </g>;
        })}
      </svg>

      <p className="mt-2 text-center text-[0.65rem] text-blue-10/70">
        Schematic network, not a survey map. City positions are stylised and no boundary is depicted.
      </p>
    </div>

    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a corridor">
        {visible.map((corridor, index) => <button
          key={corridor.id}
          role="tab"
          aria-selected={corridor.id === selected.id}
          onClick={() => setSelectedId(corridor.id)}
          className={cn(
            "inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 text-sm font-semibold",
            corridor.id === selected.id ? "border-white bg-white text-blue-80" : "border-white/35 text-white hover:bg-white/10",
          )}
        >
          <span className="size-2.5 rounded-full" style={{ background: PALETTE[index % PALETTE.length] }} aria-hidden="true" />
          {corridor.code}
        </button>)}
      </div>

      <article className="mt-4 overflow-hidden rounded-lg border border-white/20 bg-white/5">
        <div className="relative aspect-[16/9]">
          <Image
            key={selected.image}
            src={selected.image}
            alt={selected.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 rounded bg-blue-90/85 px-2 py-1 text-[0.58rem] font-bold uppercase tracking-wider text-white">Illustration</span>
        </div>
        <div className="p-5">
          <p className="text-[0.66rem] font-bold uppercase tracking-[.09em] text-blue-10">{selected.code}</p>
          <h3 className="mt-1 text-2xl font-bold">{selected.name}</h3>
          <p className="mono mt-2 text-lg font-bold">{selected.lengthKm.toLocaleString("en-IN")} km</p>
          <dl className="mt-4 grid gap-x-5 gap-y-2 text-sm sm:grid-cols-2">
            <div className="flex gap-2">
              <dt className="sr-only">Route</dt>
              <dd className="flex gap-2 text-blue-10"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{selected.from} to {selected.to}</dd>
            </div>
            {selected.opened && <div className="flex gap-2">
              <dt className="sr-only">Opened</dt>
              <dd className="flex gap-2 text-blue-10"><CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{selected.opened}</dd>
            </div>}
            <div className="flex gap-2 sm:col-span-2">
              <dt className="sr-only">States</dt>
              <dd className="flex gap-2 text-blue-10"><Route className="mt-0.5 size-4 shrink-0" aria-hidden="true" />Passes through {selected.states.length} states and union territories</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-blue-10">{selected.note}</p>
        </div>
      </article>
    </div>
  </div>;
}
