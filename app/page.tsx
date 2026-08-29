import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, Car, CircleUserRound, FileText, Gauge, ReceiptText, ShieldCheck, Sparkles } from "lucide-react";
import { NoticeCarousel } from "@/components/home/notice-carousel";
import { NationalHero } from "@/components/home/city-hero";
import { AuthorityPanel } from "@/components/home/authority-panel";
import { Newsroom } from "@/components/home/newsroom";
import { NetworkStats } from "@/components/home/network-stats";
import { LanguageBanner } from "@/components/locale/language-banner";
import { ModeTag } from "@/components/ui/mode-tag";
import { services } from "@/lib/services";

export const metadata:Metadata={title:"Parivahan 2.0 | Buildwhatmovesindia Hackathon",description:"Find license, vehicle, challan, PUC, and emergency services by what you need to do."};

const licenceItems=[["Learner’s license","/licence/learner"],["Driving license","/licence/driving"],["Renewal","/licence"],["Duplicate license","/licence"],["Address change","/licence"],["Track application","/account/applications"]];
const vehicleItems=[["Check a vehicle","/vehicle/lookup"],["Ownership transfer","/vehicle/transfer"],["PUC check","/vehicle/puc"],["Registration renewal","/vehicle"],["Finance closure","/vehicle"],["Vehicle documents","/account"]];
const smallTiles=[
  {title:"Review Challans",copy:"See evidence before you pay or contest.",href:"/challans",icon:ReceiptText,color:"bg-red-10 text-red"},
  {title:"Track an Application",copy:"See the state, SLA clock, and next step.",href:"/account/applications",icon:ShieldCheck,color:"bg-blue-10 text-blue-70"},
  {title:"Assisted Mode",copy:"Describe the situation in everyday words.",href:"/assist",icon:Sparkles,color:"bg-saffron-10 text-saffron"},
  {title:"Book a PUC Check",copy:"Find a centre and reserve a visit.",href:"/vehicle/puc",icon:Gauge,color:"bg-green-10 text-green"},
  {title:"Documents",copy:"Keep RC, PUC, insurance, and licenses together.",href:"/account",icon:FileText,color:"bg-blue-10 text-blue-70"},
];

export default function HomePage(){return <>
  <NationalHero />
  <section className="page-wrap relative z-10 -mt-14"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    <ServiceMegaTile title="License Services (SARATHI)" copy="Apply, renew, or fix a license. Sarathi is the system underneath, not a choice you need to make." href="/licence" icon={CircleUserRound} items={licenceItems} className="lg:col-span-2" cover="/tiles/licence.webp" coverAlt="A person holding a driving license beside a driving school car" />
    <ServiceMegaTile title="Vehicle Services (VAHAN)" copy="Check, transfer, or update a vehicle. Vahan stays visible as provenance, not navigation." href="/vehicle" icon={Car} items={vehicleItems} className="lg:col-span-2" vehicle cover="/tiles/vehicle.webp" coverAlt="A scooter, a car, and a goods vehicle parked outside a transport office" />
    <div className="md:col-span-2 lg:col-span-3"><NoticeCarousel /></div>
    {smallTiles.map(({title,copy,href,icon:Icon,color})=><Link key={title} href={href} className="group flex h-full min-h-[210px] flex-col rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-2 transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-[3px] hover:shadow-3 motion-reduce:transform-none motion-reduce:transition-none"><span className={`grid size-12 place-items-center rounded ${color}`}><Icon className="size-6" strokeWidth={1.75} aria-hidden="true" /></span><h2 className="mt-4 text-lg font-semibold">{title}</h2><p className="mt-2 text-sm text-ink-2">{copy}</p><span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-70">Open service<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></span></Link>)}
  </div></section>
  <section className="border-y border-line bg-surface"><div className="page-wrap section-space"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><span className="eyebrow text-blue-70">Popular Services</span><h2 className="mt-2 text-2xl font-bold">Start with a Clear Cost and Timeline</h2></div><Link href="/services" className="font-semibold">View All Services</Link></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.filter((service)=>service.status==="live").slice(0,6).map((service)=><Link key={service.id} href={service.href ?? `/services/${service.id}`} className="flex min-h-[230px] flex-col rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-2 motion-reduce:transform-none"><div className="flex items-start justify-between gap-3"><service.icon className="size-6 text-blue-70" strokeWidth={1.75} aria-hidden="true" /><ModeTag mode={service.mode} /></div><h3 className="mt-4 text-lg font-semibold">{service.title}</h3><p className="mt-2 text-sm text-ink-2">{service.description}</p><div className="mono mt-auto flex gap-5 border-t border-line-2 pt-4 text-xs text-ink-3"><span><b className="text-ink">{service.fee}</b> fee</span><span><b className="text-ink">{service.duration}</b></span></div></Link>)}</div></div></section>
  <NetworkStats />
  <Newsroom />
  <AuthorityPanel />
  <section id="language" className="page-wrap section-space"><LanguageBanner /></section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"GovernmentService","name":"Parivahan 2.0","serviceType":"Citizen road transport service prototype","areaServed":"India","isRelatedTo":"Independent hackathon prototype"})}} />
  </>}

function ServiceMegaTile({title,copy,href,icon:Icon,items,className,vehicle=false,cover,coverAlt}:{title:string;copy:string;href:string;icon:typeof Bike;items:string[][];className?:string;vehicle?:boolean;cover?:string;coverAlt?:string}){return <article className={`h-full overflow-hidden rounded-lg border border-line bg-surface shadow-2 ${className??""}`}>
  {cover&&<div className="relative h-48 sm:h-64"><Image src={cover} alt={coverAlt??""} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /><div className="absolute inset-0" style={{background:vehicle?"linear-gradient(to top, rgba(255,255,255,1) 4%, rgba(255,255,255,.35) 55%, rgba(15,122,77,.18) 100%)":"linear-gradient(to top, rgba(255,255,255,1) 4%, rgba(255,255,255,.35) 55%, rgba(11,78,162,.18) 100%)"}} /></div>}
  <div className="p-6 pt-4"><div className="flex items-start gap-4"><span className={`grid size-14 shrink-0 place-items-center rounded ${vehicle?"bg-green-10 text-green":"bg-blue-10 text-blue-70"}`}><Icon className="size-7" strokeWidth={1.75} aria-hidden="true" /></span><div><h2 className="text-2xl font-bold">{title}</h2><p className="mt-1 text-sm text-ink-2">{copy}</p></div></div>
  <ul className="mt-6 grid gap-1 sm:grid-cols-2">{items.map(([label,itemHref])=><li key={itemHref+label}><Link href={itemHref} className="flex min-h-[46px] items-center justify-between rounded-sm px-3 text-sm font-medium text-ink hover:bg-blue-05 hover:text-blue-70">{label}<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></Link></li>)}</ul>
  <Link href={href} className="mt-4 inline-flex items-center gap-1 font-semibold">All {title}<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></Link></div></article>}
