"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, ChevronDown, CircleUserRound, FileCheck2, FileText, Gauge, GraduationCap, HeartPulse, Home, Menu, RefreshCw, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AccessibilityControls } from "./accessibility-controls";
import { AccountMenu } from "./account-menu";
import { RegionTrigger } from "@/components/locale/region-trigger";
import { AssistDialog } from "@/components/assist/assist-dialog";
import { SathiLauncher } from "@/components/assist/sathi-launcher";
import { BackToTop } from "./back-to-top";
import { buttonVariants } from "@/components/ui/button";
import { ModeTag } from "@/components/ui/mode-tag";
import type { DeliveryMode } from "@/lib/services";
import { cn } from "@/lib/utils/cn";

const licenceLinks = [["Learner’s License", "/licence/learner"], ["Driving License", "/licence/driving"], ["Renew a License", "/licence"], ["Track an Application", "/account/applications"]];
const vehicleLinks = [["Check a Vehicle", "/vehicle/lookup"], ["Transfer Ownership", "/vehicle/transfer"], ["Book a PUC Check", "/vehicle/puc"], ["Vehicle Documents", "/account"]];

const emblemSlots = [
  { label: "Ministry of Road Transport and Highways", image: "/footer-logos/morth-logo.svg", href: "https://morth.gov.in/" },
  { label: "Digital India", image: "/footer-logos/digital-india.webp", href: "https://www.digitalindia.gov.in/" },
  { label: "DigiLocker", image: "/footer-logos/digilocker-logo.webp", href: "https://www.digilocker.gov.in/" },
  { label: "National Highways Authority of India", image: "/footer-logos/nhai-logo.webp", href: "https://nhai.gov.in/" },
];

type MegaItem = { label: string; href: string; icon: typeof Home; hint: string; mode: DeliveryMode };
const megaMenus: Record<"licence" | "vehicle", { eyebrow: string; items: MegaItem[] }> = {
  licence: {
    eyebrow: "License Situations",
    items: [
      { label: "Learner’s License", href: "/licence/learner", icon: GraduationCap, hint: "Apply and take the test online", mode: "contactless" },
      { label: "Driving License", href: "/licence/driving", icon: CircleUserRound, hint: "After 30 days on a learner’s", mode: "visit" },
      { label: "Renew a License", href: "/licence", icon: RefreshCw, hint: "Up to 1 year before expiry", mode: "faceless" },
      { label: "Track an Application", href: "/account/applications", icon: ShieldCheck, hint: "Service clock and next step", mode: "faceless" },
    ],
  },
  vehicle: {
    eyebrow: "Vehicle Situations",
    items: [
      { label: "Check a Vehicle", href: "/vehicle/lookup", icon: Car, hint: "Free, no sign-in needed", mode: "contactless" },
      { label: "Transfer Ownership", href: "/vehicle/transfer", icon: FileCheck2, hint: "Check before money moves", mode: "faceless" },
      { label: "Book a PUC Check", href: "/vehicle/puc", icon: Gauge, hint: "Emission test at a centre", mode: "visit" },
      { label: "Vehicle Documents", href: "/account", icon: FileText, hint: "RC, PUC, and insurance", mode: "contactless" },
    ],
  },
};

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mega, setMega] = useState<"licence" | "vehicle" | null>(null);
  // A submenu page still belongs to its section, so match on the prefix rather than the
  // exact path: /licence/learner/apply must still light up License Services.
  const inSection = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);
  return <>
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <div className="bg-[#111827] px-4 py-1.5 text-center text-[0.72rem] leading-snug text-slate-200">Independent hackathon prototype. Not affiliated with or endorsed by any government body.</div>
    <div className="bg-blue-90 text-blue-10"><div className="page-wrap flex min-h-10 items-center gap-3 overflow-x-auto text-xs"><Link href="/" className="utility-button"><Home className="size-4" strokeWidth={1.75} aria-hidden="true" />Home</Link><span className="hidden h-4 w-px bg-white/25 sm:block" /><RegionTrigger /><Link href="/about/mocked#accessibility" className="utility-button hidden md:inline-flex">Screen reader access</Link><AccessibilityControls /></div></div>
    <header className="border-b border-line bg-surface"><div className="page-wrap flex min-h-[88px] items-center justify-between gap-4 py-3">
      <Link href="/" className="min-w-0 leading-tight no-underline" aria-label="Parivahan 2.0 home" translate="no">
        <span className="block whitespace-nowrap text-lg font-bold tracking-wide text-blue-70 sm:text-2xl">Parivahan 2.0 🇮🇳</span>
        {/* MoRTH's own road-safety slogan rather than an invented tagline. */}
        <span className="font-devanagari mt-0.5 block text-[0.68rem] font-semibold text-blue-80 sm:text-sm">नागरिक परिवहन सेवाएं</span>
      </Link>
      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0 text-right leading-tight">
          <p className="font-devanagari text-[0.66rem] font-semibold text-blue-80 sm:text-sm">सड़क परिवहन</p>
          <p className="mt-1 hidden text-[0.62rem] font-semibold text-blue-90 sm:block sm:text-sm">Ministry of Road Transport and Highways</p>
          <p className="hidden text-xs text-ink-3 lg:block">Citizen service design prototype</p>
        </div>
        <span className="relative block h-[70px] w-[54px] shrink-0" aria-hidden="true">
          <Image src="/govtlogo-ashok-chakra.svg" alt="" fill priority sizes="54px" className="object-contain" />
        </span>
      </div>
    </div></header>
    <nav className="sticky top-0 z-50 bg-blue-70 text-white shadow-1" aria-label="Primary navigation"><div className="page-wrap relative flex min-h-[54px] items-center gap-1">
      <Link href="/services" aria-current={inSection("/services") ? "page" : undefined} className={cn("nav-link flex", inSection("/services") && "nav-link-active")}>All Services</Link>
      <button className={cn("nav-link hidden lg:flex", inSection("/licence") && "nav-link-active")} aria-current={inSection("/licence") ? "true" : undefined} aria-expanded={mega === "licence"} onClick={() => setMega(mega === "licence" ? null : "licence")}>License Services<ChevronDown className="size-4" aria-hidden="true" /></button>
      <button className={cn("nav-link hidden lg:flex", inSection("/vehicle") && "nav-link-active")} aria-current={inSection("/vehicle") ? "true" : undefined} aria-expanded={mega === "vehicle"} onClick={() => setMega(mega === "vehicle" ? null : "vehicle")}>Vehicle Services<ChevronDown className="size-4" aria-hidden="true" /></button>
      <Link href="/challans" aria-current={inSection("/challans") ? "page" : undefined} className={cn("nav-link hidden md:flex", inSection("/challans") && "nav-link-active")}>Challans</Link>
      <Link href="/contact" aria-current={inSection("/contact") ? "page" : undefined} className={cn("nav-link hidden xl:flex", inSection("/contact") && "nav-link-active")}>Contact</Link>
      <div className="ml-auto hidden items-center gap-2 md:flex"><Link href="/sos" className={buttonVariants({ variant: "inverse", size: "sm" })}><HeartPulse className="size-4" strokeWidth={1.75} aria-hidden="true" />Golden Hour</Link><AccountMenu /></div>
      {/* Golden Hour sits in the mobile bar too. It is the one link someone may need while
          stopped at the roadside, so it cannot be buried behind the hamburger. */}
      <div className="ml-auto flex items-center gap-1 md:hidden">
        <Link href="/sos" className={cn(buttonVariants({ variant: "inverse", size: "sm" }), "gap-1.5 px-3")} aria-label="Golden Hour emergency help">
          <HeartPulse className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" /><span className="hidden sm:inline">Golden Hour</span>
        </Link>
        <button className="grid size-12 place-items-center rounded-sm hover:bg-white/15" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>{mobileOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}</button>
      </div>
      {mega && <div className="absolute inset-x-0 top-full hidden border-b-4 border-blue-70 bg-surface text-ink shadow-3 lg:block" onMouseLeave={() => setMega(null)}>
        <div className="grid grid-cols-[1.6fr_1fr] gap-8 px-6 py-6">
          <div>
            <p className="eyebrow text-ink-3">{megaMenus[mega].eyebrow}</p>
            <ul className="mt-3 grid grid-cols-2 gap-1.5">
              {megaMenus[mega].items.map((item) => <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMega(null)}
                  className="group flex items-start gap-3 rounded-sm border border-transparent p-3 text-ink no-underline hover:border-line hover:bg-blue-05"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded bg-blue-10 text-blue-70 group-hover:bg-blue-70 group-hover:text-white">
                    <item.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold group-hover:text-blue-70">{item.label}</span>
                      <ModeTag mode={item.mode} />
                    </span>
                    <span className="mt-1 block text-sm text-ink-2">{item.hint}</span>
                  </span>
                </Link>
              </li>)}
            </ul>
            <Link href={mega === "licence" ? "/licence" : "/vehicle"} onClick={() => setMega(null)} className="mt-3 inline-flex items-center gap-1.5 px-3 font-semibold">
              All {mega === "licence" ? "license" : "vehicle"} services<ChevronDown className="size-4 -rotate-90" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded bg-blue-05 p-5">
            <p className="font-semibold text-blue-90">You do not need to know the department</p>
            <p className="mt-2 text-sm text-ink-2">License services run on Sarathi. Vehicle services run on Vahan. You should not need to know which one owns your problem.</p>
            <div className="mt-4 space-y-2 border-t border-blue-10 pt-4">
              {(["contactless", "faceless", "visit"] as const).map((mode) => <div key={mode} className="flex items-center gap-2 text-xs text-ink-2">
                <ModeTag mode={mode} />
                <span>{mode === "contactless" ? "Finishes fully online" : mode === "faceless" ? "Officer reviews without meeting you" : "A physical step is unavoidable"}</span>
              </div>)}
            </div>
          </div>
        </div>
      </div>}
    </div>{mobileOpen && <div className="border-t border-white/20 bg-blue-80 px-4 pb-5 md:hidden"><div className="grid gap-1 pt-3">{[...licenceLinks, ...vehicleLinks, ["Review Challans", "/challans"], ["Contact and Support", "/contact"], ["What Is Mocked", "/about/mocked"]].map(([label, href]) => <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="min-h-[46px] rounded-sm px-3 py-3 font-medium text-white hover:bg-white/10">{label}</Link>)}</div></div>}</nav>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="mt-16 bg-blue-90 pb-24 pt-12 text-blue-10">
      <div className="page-wrap grid gap-10 lg:grid-cols-[1.15fr_1.85fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="relative block h-20 w-14 shrink-0" aria-hidden="true"><Image src="/govtlogo-ashok-chakra.svg" alt="" fill sizes="56px" className="object-contain brightness-0 invert" /></span>
            <div><p className="text-2xl font-bold tracking-wide text-white">PARIVAHAN 2.0</p><p className="font-devanagari mt-1 text-sm text-blue-10">नागरिक परिवहन सेवाएं</p></div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-blue-10">Road transport services organised around the citizen’s situation, with the responsible system and state rules kept visible.</p>
          <Link href="/about/mocked" className="mt-5 inline-flex min-h-[46px] items-center rounded-sm border border-white/30 px-4 font-semibold text-white no-underline hover:bg-white/10">Read what is mocked</Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <FooterColumn title="Citizen services" items={[["All Services", "/services"], ["License and Sarathi", "/licence"], ["Vehicle and Vahan", "/vehicle"], ["Review Challans", "/challans"]]} />
          <FooterColumn title="Help and safety" items={[["Ask Saathi", "/assist"], ["Golden Hour", "/sos"], ["Track Applications", "/account/applications"], ["Contact and Grievance", "/contact"]]} />
          <FooterColumn title="Account and trust" items={[["My Account", "/account"], ["Sign In", "/login"], ["What Is Mocked", "/about/mocked"], ["Accessibility", "/about/mocked#accessibility"]]} />
        </div>
      </div>
      <div className="page-wrap mt-10 border-t border-white/20 pt-8">
        <p className="text-sm font-semibold text-white">Associated government institutions</p>
        {/* One white band rather than a white plate per logo: the marks are transparent PNG/SVG,
            so individual plates boxed them at uneven sizes. Equal frame height normalises the
            square marks (DigiLocker) against the wide ones (NHAI, MoRTH). */}
        <div className="mt-4 rounded-lg bg-white p-3 shadow-1">
          <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {emblemSlots.map((slot) => <li key={slot.label}>
              <a href={slot.href} target="_blank" rel="noreferrer noopener" aria-label={`${slot.label}, opens official site`} className="grid min-h-[92px] place-items-center rounded px-4 text-center no-underline transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-blue-05 motion-reduce:transform-none">
                <span className="relative h-16 w-full">
                  <Image src={slot.image} alt={slot.label} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-contain" />
                </span>
              </a>
            </li>)}
          </ul>
        </div>
        <div className="mt-7 grid gap-4 border-t border-white/20 pt-5 text-xs leading-relaxed text-blue-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-4xl">This independent prototype does not connect to Sarathi, Vahan, eChallan, DigiLocker, Aadhaar, 112, an insurer, a payment gateway, or any live government system. Official marks link to their own websites and do not imply endorsement.</p>
          <p className="font-semibold text-white">Built for Build What Moves India</p>
        </div>
      </div>
    </footer>
    <nav className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-3 md:hidden" aria-label="Mobile navigation"><MobileLink href="/" label="Home" icon={Home} active={pathname === "/"} /><MobileLink href="/services" label="Services" icon={FileText} active={pathname === "/services"} /><button className="flex min-h-[62px] flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold text-saffron" onClick={() => window.dispatchEvent(new CustomEvent("parivahan:assist"))}><Sparkles className="size-5" strokeWidth={1.75} aria-hidden="true" />Saathi</button><MobileLink href="/sos" label="SOS" icon={HeartPulse} active={pathname === "/sos"} /><MobileLink href="/account" label="Account" icon={CircleUserRound} active={pathname.startsWith("/account")} /></nav>
    <AssistDialog />
    <SathiLauncher />
    <BackToTop />
  </>;
}

function FooterColumn({ title, items }: { title: string; items: string[][] }) { return <div><p className="font-semibold text-white">{title}</p><ul className="mt-3 space-y-1 text-sm">{items.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-[40px] items-center text-blue-10 hover:text-white">{label}</Link></li>)}</ul></div>; }
function MobileLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: typeof Home; active: boolean }) { return <Link href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-[62px] flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold no-underline", active ? "text-blue-70" : "text-ink-3")}><Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />{label}</Link>; }
