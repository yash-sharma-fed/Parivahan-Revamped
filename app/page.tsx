import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, Car, CircleUserRound, FileText, Gauge, HeartPulse, ReceiptText, ShieldCheck, Sparkles } from "lucide-react";
import { HeroSearch } from "@/components/home/hero-search";
import { NoticeCarousel } from "@/components/home/notice-carousel";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { AuthorityPanel } from "@/components/home/authority-panel";
import { Newsroom } from "@/components/home/newsroom";
import { NetworkStats } from "@/components/home/network-stats";
import { LanguageBanner } from "@/components/locale/language-banner";
import { ModeTag } from "@/components/ui/mode-tag";
import { services } from "@/lib/services";

export const metadata:Metadata={title:"Citizen Transport Services",description:"Find licence, vehicle, challan, PUC, and emergency services by what you need to do."};

const licenceItems=[["Learner’s licence","/licence/learner"],["Driving licence","/licence/driving"],["Renewal","/licence"],["Duplicate licence","/licence"],["Address change","/licence"],["Track application","/account/applications"]];
const vehicleItems=[["Check a vehicle","/vehicle/lookup"],["Ownership transfer","/vehicle/transfer"],["PUC check","/vehicle/puc"],["Registration renewal","/vehicle"],["Finance closure","/vehicle"],["Vehicle documents","/account"]];
const smallTiles=[
  {title:"Review Challans",copy:"See evidence before you pay or contest.",href:"/challans",icon:ReceiptText,color:"bg-red-10 text-red"},
  {title:"Track an Application",copy:"See the state, SLA clock, and next step.",href:"/account/applications",icon:ShieldCheck,color:"bg-blue-10 text-blue-70"},
  {title:"Assisted Mode",copy:"Describe the situation in everyday words.",href:"/assist",icon:Sparkles,color:"bg-saffron-10 text-saffron"},
  {title:"Book a PUC Check",copy:"Find a centre and reserve a visit.",href:"/vehicle/puc",icon:Gauge,color:"bg-green-10 text-green"},
  {title:"Documents",copy:"Keep RC, PUC, insurance, and licences together.",href:"/account",icon:FileText,color:"bg-blue-10 text-blue-70"},
  {title:"Golden Hour",copy:"Emergency details and PM-RAHAT guidance, offline.",href:"/sos",icon:HeartPulse,color:"bg-red-10 text-red"},
];

export default function HomePage(){return <>
  <section className="relative overflow-hidden bg-gradient-to-br from-blue-90 via-blue-80 to-blue-60 pb-24 pt-12 text-white sm:pt-16"><div className="page-wrap grid items-center gap-8 lg:min-h-[30rem] lg:grid-cols-[1fr_minmax(24rem,.82fr)]"><div className="relative z-10"><span className="eyebrow text-blue-10">One Place for Road Transport Services</span><h1 className="mt-3 max-w-[18ch] text-balance text-[clamp(2rem,5vw,3.25rem)] font-bold">What Do You Need to Do Today?</h1><p className="mt-4 max-w-2xl text-pretty text-base text-blue-10 sm:text-lg">Start with your situation. We will infer the department and state wherever your document already tells us.</p><div className="mt-7"><HeroSearch /></div></div><HeroCarousel /></div></section>
  <section className="page-wrap relative z-10 -mt-14"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    <ServiceMegaTile title="Licence Services" copy="Apply, renew, or fix a licence without choosing Sarathi first." href="/licence" icon={CircleUserRound} items={licenceItems} className="lg:col-span-2 lg:row-span-2" cover="/tiles/licence.webp" coverAlt="A person holding a driving licence beside a driving school car" />
    <ServiceMegaTile title="Vehicle Services" copy="Check, transfer, or update a vehicle without choosing Vahan first." href="/vehicle" icon={Car} items={vehicleItems} className="lg:col-span-2 lg:row-span-2" vehicle cover="/tiles/vehicle.webp" coverAlt="A scooter, a car, and a goods vehicle parked outside a transport office" />
    <div className="md:col-span-2 lg:col-span-1"><NoticeCarousel /></div>
    {smallTiles.map(({title,copy,href,icon:Icon,color})=><Link key={title} href={href} className="group flex min-h-[210px] flex-col rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-2 transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-[3px] hover:shadow-3 motion-reduce:transform-none motion-reduce:transition-none"><span className={`grid size-12 place-items-center rounded ${color}`}><Icon className="size-6" strokeWidth={1.75} aria-hidden="true" /></span><h2 className="mt-4 text-lg font-semibold">{title}</h2><p className="mt-2 text-sm text-ink-2">{copy}</p><span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-70">Open service<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></span></Link>)}
  </div></section>
  <section className="page-wrap section-space"><div className="mb-6"><span className="eyebrow text-blue-70">Delivery Mode</span><h2 className="mt-2 text-balance text-2xl font-bold">Know What “Online” Actually Means</h2></div><div className="grid gap-4 md:grid-cols-3"><ModeCard mode="contactless" title="Contactless" copy="The full service completes online through electronic identity checks. No officer visit is needed." example="Example: learner’s licence in supported states." /><ModeCard mode="faceless" title="Faceless" copy="You apply online and an officer reviews the record without meeting you." example="Example: vehicle ownership transfer." /><ModeCard mode="visit" title="Needs a Visit" copy="A physical test, inspection, or emission reading is required, so the visit cannot be removed." example="Example: PUC emission check." /></div></section>
  <section className="border-y border-line bg-surface"><div className="page-wrap section-space"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><span className="eyebrow text-blue-70">Popular Services</span><h2 className="mt-2 text-2xl font-bold">Start with a Clear Cost and Timeline</h2></div><Link href="/services" className="font-semibold">View All Services</Link></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.filter((service)=>service.status==="live").slice(0,6).map((service)=><Link key={service.id} href={service.href ?? `/services/${service.id}`} className="flex min-h-[230px] flex-col rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-2 motion-reduce:transform-none"><div className="flex items-start justify-between gap-3"><service.icon className="size-6 text-blue-70" strokeWidth={1.75} aria-hidden="true" /><ModeTag mode={service.mode} /></div><h3 className="mt-4 text-lg font-semibold">{service.title}</h3><p className="mt-2 text-sm text-ink-2">{service.description}</p><div className="mono mt-auto flex gap-5 border-t border-line-2 pt-4 text-xs text-ink-3"><span><b className="text-ink">{service.fee}</b> fee</span><span><b className="text-ink">{service.duration}</b></span></div></Link>)}</div></div></section>
  <NetworkStats />
  <Newsroom />
  <AuthorityPanel />
  <section id="language" className="page-wrap section-space"><LanguageBanner /></section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"GovernmentService","name":"Parivahan Sewa Revamp","serviceType":"Citizen road transport service prototype","areaServed":"India","isRelatedTo":"Independent hackathon prototype"})}} />
  </>}

function ServiceMegaTile({title,copy,href,icon:Icon,items,className,vehicle=false,cover,coverAlt}:{title:string;copy:string;href:string;icon:typeof Bike;items:string[][];className?:string;vehicle?:boolean;cover?:string;coverAlt?:string}){return <article className={`overflow-hidden rounded-lg border border-line bg-surface shadow-2 ${className??""}`}>
  {cover&&<div className="relative h-32 sm:h-40"><Image src={cover} alt={coverAlt??""} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /><div className="absolute inset-0" style={{background:vehicle?"linear-gradient(to top, rgba(255,255,255,1) 4%, rgba(255,255,255,.35) 55%, rgba(15,122,77,.18) 100%)":"linear-gradient(to top, rgba(255,255,255,1) 4%, rgba(255,255,255,.35) 55%, rgba(11,78,162,.18) 100%)"}} /></div>}
  <div className="p-6 pt-4"><div className="flex items-start gap-4"><span className={`grid size-14 shrink-0 place-items-center rounded ${vehicle?"bg-green-10 text-green":"bg-blue-10 text-blue-70"}`}><Icon className="size-7" strokeWidth={1.75} aria-hidden="true" /></span><div><h2 className="text-2xl font-bold">{title}</h2><p className="mt-1 text-sm text-ink-2">{copy}</p></div></div>
  <ul className="mt-6 grid gap-1 sm:grid-cols-2">{items.map(([label,itemHref])=><li key={itemHref+label}><Link href={itemHref} className="flex min-h-[46px] items-center justify-between rounded-sm px-3 text-sm font-medium text-ink hover:bg-blue-05 hover:text-blue-70">{label}<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></Link></li>)}</ul>
  <Link href={href} className="mt-4 inline-flex items-center gap-1 font-semibold">All {title}<ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" /></Link></div></article>}
function ModeCard({mode,title,copy,example}:{mode:"contactless"|"faceless"|"visit";title:string;copy:string;example:string}){const border=mode==="contactless"?"border-t-green":mode==="faceless"?"border-t-blue-70":"border-t-amber";return <div className={`rounded border border-line border-t-4 ${border} bg-surface p-5 shadow-1`}><ModeTag mode={mode} /><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm text-ink-2">{copy}</p><p className="mt-3 text-xs text-ink-3">{example}</p></div>}
