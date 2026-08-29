"use client";

import { Mercator } from "@visx/geo";
import type { Feature, FeatureCollection, MultiPolygon } from "geojson";
import Image from "next/image";
import { ExternalLink, MapPin, Route } from "lucide-react";
import { useState } from "react";
import indiaOutlineData from "@/data/india-outline.json";
import { cities, cityById, corridors, type Corridor } from "@/lib/highways";
import { cn } from "@/lib/utils/cn";

const WIDTH = 420;
const HEIGHT = 500;
const PUBLISHED_HIGHWAY_TOTAL = 668;
const INDIA = (indiaOutlineData as FeatureCollection<MultiPolygon>).features[0] as Feature<MultiPolygon>;
const PALETTE = ["#74D0A2", "#FFC76A", "#7AB7ED", "#F18C7E", "#C4A2EA", "#66C9CC"];

function svgNumber(value: number) {
  return value.toFixed(2);
}

function routePath(corridor: Corridor, projection: (point: [number, number]) => [number, number] | null) {
  return corridor.path
    .map((id) => cityById(id))
    .filter((city): city is NonNullable<typeof city> => Boolean(city))
    .map((city) => projection([city.longitude, city.latitude]))
    .filter((point): point is [number, number] => Boolean(point))
    .map((point, index) => `${index === 0 ? "M" : "L"}${point[0].toFixed(1)} ${point[1].toFixed(1)}`)
    .join(" ");
}

export function CorridorMap() {
  const [selectedId, setSelectedId] = useState<string>("nh44");
  const selected = corridors.find((corridor) => corridor.id === selectedId) ?? corridors[0]!;
  const selectedCities = cities.filter((city) => selected.path.includes(city.id));

  return <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(22rem,.9fr)]">
    <div className="rounded-lg border border-white/20 bg-[#082F5D]/90 p-4 sm:p-5">
      <div className="mb-3">
        <p className="text-sm font-semibold text-white">All India, {corridors.length} national highways</p>
        <p className="mt-1 text-xs text-blue-10">Select a route to trace its national corridor.</p>
      </div>

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mx-auto block w-full max-w-[31rem]" role="img" aria-label={`Official Survey of India outline showing ${corridors.length} selectable national highway corridors. ${selected.code} is selected.`}>
        <Mercator data={[INDIA]} fitExtent={[[[18, 18], [WIDTH - 18, HEIGHT - 18]], INDIA]}>
          {({ features, projection }) => <>
            {features.map(({ path }, index) => <path key={index} d={path ?? ""} fill="#0C3C70" stroke="#8FC0F0" strokeWidth="1.4" />)}
            {corridors.map((corridor) => {
              const active = corridor.id === selected.id;
              const color = PALETTE[corridors.findIndex((item) => item.id === corridor.id) % PALETTE.length];
              const d = routePath(corridor, projection);
              return <g key={corridor.id}>
                <path d={d} fill="none" stroke="#062A54" strokeWidth={active ? 8 : 5} strokeOpacity=".9" strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke={color} strokeWidth={active ? 4.5 : 2.25} strokeOpacity={active ? 1 : .58} strokeLinecap="round" strokeLinejoin="round" />
              </g>;
            })}
            {selectedCities.map((city) => {
              const point = projection([city.longitude, city.latitude]);
              if (!point) return null;
              return <g key={city.id}>
                <circle cx={svgNumber(point[0])} cy={svgNumber(point[1])} r="4.2" fill="#FFFFFF" stroke="#062A54" strokeWidth="2" />
                <text x={svgNumber(point[0] + 7)} y={svgNumber(point[1] + 3.5)} fontSize="10" fill="#FFFFFF" fontWeight="600" paintOrder="stroke" stroke="#062A54" strokeWidth="3">{city.name}</text>
              </g>;
            })}
          </>}
        </Mercator>
      </svg>
      <p className="mt-2 text-center text-[0.68rem] text-blue-10/75">
        India boundary from the <a href="https://surveyofindia.gov.in/pages/outline-maps-of-india" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-white underline">Survey of India 1:16m official vector<ExternalLink className="size-3" aria-hidden="true" /></a>. Route lines use city centroids and are not navigation guidance.
      </p>
    </div>

    <div className="flex min-w-0 flex-col">
      <p className="text-sm font-semibold text-white">Choose a national highway</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2" aria-label="National highways">
        {corridors.map((corridor) => <button key={corridor.id} aria-pressed={corridor.id === selected.id} onClick={() => setSelectedId(corridor.id)} className={cn("flex min-h-[52px] items-center justify-between rounded-sm border px-3 text-left text-sm font-semibold", corridor.id === selected.id ? "border-white bg-white text-blue-80" : "border-white/30 bg-white/5 text-white hover:bg-white/10")}>
          <span>{corridor.code}</span><span className="mono text-[0.68rem] opacity-75">{corridor.lengthKm.toLocaleString("en-IN")} km</span>
        </button>)}
        <a
          href="https://morth.nic.in/sites/default/files/AR-MoRTH_Annual%20Report_2023-24_English.pdf"
          target="_blank"
          rel="noreferrer noopener"
          className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/30 bg-white/5 px-3 text-left text-sm font-semibold text-white no-underline hover:bg-white/10"
          aria-label={`${PUBLISHED_HIGHWAY_TOTAL - corridors.length} more national highways. Open the Ministry annual report.`}
        >
          <span>+{PUBLISHED_HIGHWAY_TOTAL - corridors.length} more</span>
          <span className="mono text-[0.68rem] opacity-75">{PUBLISHED_HIGHWAY_TOTAL} total</span>
        </a>
      </div>

      <article className="mt-4 grid min-h-[176px] overflow-hidden rounded-lg border border-white/20 bg-white/5 sm:grid-cols-[9.5rem_1fr]">
        <div className="relative min-h-[150px]">
          <Image key={selected.image} src={selected.image} alt={selected.imageAlt} fill loading="lazy" sizes="(max-width: 640px) 100vw, 152px" className="object-cover" />
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-blue-10">{selected.code}, {selected.lengthKm.toLocaleString("en-IN")} km</p>
          <h3 className="mt-1 text-xl font-semibold text-white">{selected.name}</h3>
          <p className="mt-2 flex gap-2 text-sm text-blue-10"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{selected.from} to {selected.to}</p>
          <p className="mt-2 flex gap-2 text-sm text-blue-10"><Route className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{selected.states.length} states and union territories</p>
          <p className="mt-3 text-sm leading-relaxed text-blue-10">{selected.note}</p>
        </div>
      </article>
    </div>
  </div>;
}
