"use client";

import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";

type RoadProject = {
  name: string;
  headline: string;
  location: string;
  detail: string;
  image: string;
  alt: string;
  source: string;
};

const PROJECTS: Record<"KA" | "DL" | "national", readonly RoadProject[]> = {
  KA: [
    {
      name: "Bengaluru-Mysuru Expressway",
      headline: "118 km",
      location: "Karnataka, NH 275",
      detail: "The access-controlled corridor links Bengaluru and Mysuru and reduces pressure on the older highway.",
      image: "/infra/Bengaluru-Mysuru-Expressway.webp",
      alt: "Bengaluru-Mysuru Expressway passing through green countryside",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1940440&lang=2&reg=48",
    },
    {
      name: "Bengaluru-Chennai Expressway",
      headline: "262 km",
      location: "Karnataka to Tamil Nadu",
      detail: "The greenfield corridor connects Bengaluru and Chennai through Karnataka, Andhra Pradesh, and Tamil Nadu.",
      image: "/infra/Bangalore-Chennai-Expressway.webp",
      alt: "A section of the Bengaluru-Chennai Expressway",
      source: "https://static.pib.gov.in/WriteReadData/userfiles/Detailsh.pdf",
    },
    {
      name: "Bengaluru-Vijayawada Corridor",
      headline: "343 km",
      location: "Karnataka to Andhra Pradesh, NH 544G",
      detail: "A six-lane access-controlled economic corridor being built between Bengaluru and Vijayawada.",
      image: "/infra/Bengaluru-Vijayawada-Expressway.webp",
      alt: "Bengaluru-Vijayawada highway corridor under construction",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2213477&lang=1&reg=6",
    },
  ],
  DL: [
    {
      name: "Delhi-Mumbai Expressway",
      headline: "1,386 km",
      location: "Delhi to Mumbai",
      detail: "The access-controlled corridor connects the national capital region with Mumbai across several states.",
      image: "/infra/Delhi-Mumbai-Expressway.webp",
      alt: "A wide section of the Delhi-Mumbai Expressway",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2039504&lang=2&reg=48",
    },
    {
      name: "Delhi-Dehradun Expressway",
      headline: "210 km",
      location: "Delhi to Uttarakhand",
      detail: "The corridor starts near Akshardham and runs through western Uttar Pradesh towards Dehradun.",
      image: "/infra/Delhi-Dehradun-Expressway.webp",
      alt: "Elevated section of the Delhi-Dehradun Expressway",
      source: "https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=271036",
    },
    {
      name: "Dwarka Expressway",
      headline: "NH 248BB",
      location: "Delhi and Gurugram",
      detail: "An urban expressway serving Dwarka, Gurugram, and the airport area in the national capital region.",
      image: "/infra/Dwarka-Expressway.webp",
      alt: "Interchange on the Dwarka Expressway",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1702479&lang=2&reg=48",
    },
  ],
  national: [
    {
      name: "Delhi-Mumbai Expressway",
      headline: "1,386 km",
      location: "North and western India",
      detail: "A major access-controlled corridor connecting the national capital region with Mumbai.",
      image: "/infra/Delhi-Mumbai-Expressway.webp",
      alt: "A wide section of the Delhi-Mumbai Expressway",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2039504&lang=2&reg=48",
    },
    {
      name: "Bengaluru-Chennai Expressway",
      headline: "262 km",
      location: "Southern India",
      detail: "A greenfield corridor connecting two major cities through three southern states.",
      image: "/infra/Bangalore-Chennai-Expressway.webp",
      alt: "A section of the Bengaluru-Chennai Expressway",
      source: "https://static.pib.gov.in/WriteReadData/userfiles/Detailsh.pdf",
    },
    {
      name: "Bengaluru-Mysuru Expressway",
      headline: "118 km",
      location: "Karnataka, NH 275",
      detail: "An access-controlled corridor built to make travel between Bengaluru and Mysuru more reliable.",
      image: "/infra/Bengaluru-Mysuru-Expressway.webp",
      alt: "Bengaluru-Mysuru Expressway passing through green countryside",
      source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1940440&lang=2&reg=48",
    },
  ],
};

export function StateCorridors() {
  const { regionCode, region } = useLocale();
  const scoped = regionCode === "KA" || regionCode === "DL";
  const projects = PROJECTS[scoped ? regionCode : "national"];

  return <section aria-labelledby="state-corridors-heading">
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h3 id="state-corridors-heading" className="text-xl font-semibold">
          {scoped ? `Road corridors for ${region.name}` : "Major road corridors across India"}
        </h3>
        <p className="mt-1 text-sm text-blue-10">
          {scoped ? "These project cards update when you change your state." : "State-specific project cards are available for Karnataka and Delhi in this prototype."}
        </p>
      </div>
      <p className="text-xs font-semibold text-blue-10" aria-live="polite">Showing {scoped ? region.name : "national"} projects</p>
    </div>
    <ul className="mt-4 grid items-stretch gap-4 md:grid-cols-3">
      {projects.map((item) => <li key={item.name} className="flex h-full flex-col overflow-hidden rounded-lg border border-white/20 bg-white/5">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-2xl font-semibold">{item.headline}</p>
          <h4 className="mt-1 font-semibold">{item.name}</h4>
          <p className="mt-0.5 flex items-start gap-1 text-xs text-blue-10">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />{item.location}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-blue-10">{item.detail}</p>
          <a href={item.source} target="_blank" rel="noreferrer noopener" className="mt-auto inline-flex min-h-[46px] items-center gap-1.5 pt-4 text-sm font-semibold text-white">
            Official project details<ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </li>)}
    </ul>
  </section>;
}
