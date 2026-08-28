"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, ChevronDown, CircleUserRound, FileCheck2, FileText, Gauge, GraduationCap, HeartPulse, Home, Menu, RefreshCw, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AccessibilityControls } from "./accessibility-controls";
import { AccountMenu } from "./account-menu";
import { RegionTrigger } from "@/components/locale/region-trigger";
import { AssistDialog } from "@/components/assist/assist-dialog";
import { SathiLauncher } from "@/components/assist/sathi-launcher";
import { buttonVariants } from "@/components/ui/button";
import { ModeTag } from "@/components/ui/mode-tag";
import type { DeliveryMode } from "@/lib/services";
import { cn } from "@/lib/utils/cn";

const licenceLinks = [["Learner’s Licence", "/licence/learner"], ["Driving Licence", "/licence/driving"], ["Renew a Licence", "/licence"], ["Track an Application", "/account/applications"]];
const vehicleLinks = [["Check a Vehicle", "/vehicle/lookup"], ["Transfer Ownership", "/vehicle/transfer"], ["Book a PUC Check", "/vehicle/puc"], ["Vehicle Documents", "/account"]];

const emblemSlots = [
  { label: "Ministry of Road Transport and Highways", detail: "morth.gov.in", href: "https://morth.gov.in/" },
  { label: "Parivahan Sewa", detail: "Vahan and Sarathi", href: "https://parivahan.gov.in/" },
  { label: "DigiLocker", detail: "digilocker.gov.in", href: "https://www.digilocker.gov.in/" },
  { label: "National Highways Authority of India", detail: "nhai.gov.in", href: "https://nhai.gov.in/" },
];

type MegaItem = { label: string; href: string; icon: typeof Home; hint: string; mode: DeliveryMode };
const megaMenus: Record<"licence" | "vehicle", { eyebrow: string; items: MegaItem[] }> = {
  licence: {
    eyebrow: "Licence Situations",
    items: [
      { label: "Learner’s Licence", href: "/licence/learner", icon: GraduationCap, hint: "Apply and take the test online", mode: "contactless" },
      { label: "Driving Licence", href: "/licence/driving", icon: CircleUserRound, hint: "After 30 days on a learner’s", mode: "visit" },
      { label: "Renew a Licence", href: "/licence", icon: RefreshCw, hint: "Up to 1 year before expiry", mode: "faceless" },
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
  return <>
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <div className="bg-[#111827] px-4 py-1.5 text-center text-[0.72rem] leading-snug text-slate-200">Independent hackathon prototype. Not affiliated with or endorsed by any government body.</div>
    <div className="bg-blue-90 text-blue-10"><div className="page-wrap flex min-h-10 items-center gap-3 overflow-x-auto text-xs"><Link href="/" className="utility-button"><Home className="size-4" strokeWidth={1.75} aria-hidden="true" />Home</Link><span className="hidden h-4 w-px bg-white/25 sm:block" /><RegionTrigger /><Link href="/about/mocked#accessibility" className="utility-button hidden md:inline-flex">Screen reader access</Link><AccessibilityControls /></div></div>
    <header className="border-b border-line bg-surface"><div className="page-wrap flex min-h-[82px] items-center gap-3 py-3"><div className="grid h-[58px] w-12 shrink-0 place-items-center rounded-sm border border-line bg-bg px-1 text-center text-[0.52rem] font-bold leading-tight text-blue-80" aria-hidden="true">CIVIC<br />PORTAL</div><div className="min-w-0 leading-tight"><p className="font-devanagari text-xs font-semibold text-blue-80 sm:text-sm">सड़क परिवहन नागरिक सेवाएं</p><p className="mt-1 text-xs font-bold text-blue-90 sm:text-sm">Citizen Transport Services</p><p className="hidden text-xs text-ink-3 md:block">Independent service design prototype</p></div><Link href="/" className="ml-auto text-right no-underline" translate="no"><span className="block text-lg font-bold tracking-wide text-blue-70 sm:text-2xl">PARIVAHAN SEWA</span><span className="hidden text-[0.62rem] tracking-[0.16em] text-ink-3 sm:block">SERVICES AROUND YOUR SITUATION</span></Link></div></header>
    <nav className="sticky top-0 z-50 bg-blue-70 text-white shadow-1" aria-label="Primary navigation"><div className="page-wrap relative flex min-h-[54px] items-center gap-1">
      <Link href="/services" className="nav-link flex">All Services</Link>
      <button className="nav-link hidden lg:flex" aria-expanded={mega === "licence"} onClick={() => setMega(mega === "licence" ? null : "licence")}>Licence Services<ChevronDown className="size-4" aria-hidden="true" /></button>
      <button className="nav-link hidden lg:flex" aria-expanded={mega === "vehicle"} onClick={() => setMega(mega === "vehicle" ? null : "vehicle")}>Vehicle Services<ChevronDown className="size-4" aria-hidden="true" /></button>
      <Link href="/challans" className="nav-link hidden md:flex">Challans</Link>
      <div className="ml-auto hidden items-center gap-2 md:flex"><Link href="/sos" className={buttonVariants({ variant: "inverse", size: "sm" })}><HeartPulse className="size-4" strokeWidth={1.75} aria-hidden="true" />Golden Hour</Link><AccountMenu /></div>
      <button className="ml-auto grid size-12 place-items-center rounded-sm hover:bg-white/15 md:hidden" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>{mobileOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}</button>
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
              All {mega === "licence" ? "licence" : "vehicle"} services<ChevronDown className="size-4 -rotate-90" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded bg-blue-05 p-5">
            <p className="font-semibold text-blue-90">You do not need to know the department</p>
            <p className="mt-2 text-sm text-ink-2">Licence services run on Sarathi. Vehicle services run on Vahan. You should not need to know which one owns your problem.</p>
            <div className="mt-4 space-y-2 border-t border-blue-10 pt-4">
              {(["contactless", "faceless", "visit"] as const).map((mode) => <div key={mode} className="flex items-center gap-2 text-xs text-ink-2">
                <ModeTag mode={mode} />
                <span>{mode === "contactless" ? "Finishes fully online" : mode === "faceless" ? "Officer reviews without meeting you" : "A physical step is unavoidable"}</span>
              </div>)}
            </div>
          </div>
        </div>
      </div>}
    </div>{mobileOpen && <div className="border-t border-white/20 bg-blue-80 px-4 pb-5 md:hidden"><div className="grid gap-1 pt-3">{[...licenceLinks, ...vehicleLinks, ["Review Challans", "/challans"], ["What Is Mocked", "/about/mocked"]].map(([label, href]) => <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="min-h-[46px] rounded-sm px-3 py-3 font-medium text-white hover:bg-white/10">{label}</Link>)}</div></div>}</nav>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="mt-16 bg-blue-90 pb-24 pt-12 text-blue-10"><div className="page-wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-5"><FooterColumn title="Licence" items={licenceLinks} /><FooterColumn title="Vehicle" items={vehicleLinks} /><FooterColumn title="Challans" items={[["Review Inbox", "/challans"], ["Pay Online", "/challans/CH-DEMO-104/pay"], ["Contest Online", "/challans/CH-DEMO-104/contest"]]} /><FooterColumn title="Support" items={[["Ask Saathi", "/assist"], ["Golden Hour", "/sos"], ["Track Applications", "/account/applications"], ["Contact and Grievance", "/contact"]]} /><FooterColumn title="Prototype" items={[["What Is Mocked", "/about/mocked"], ["All Services", "/services"], ["Sign In", "/login"]]} /></div><div className="page-wrap mt-10 border-t border-white/20 pt-8">
      <p className="text-[0.68rem] font-bold uppercase tracking-[.1em] text-blue-10/80">Related official portals</p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {emblemSlots.map((slot) => <li key={slot.label}>
          <a href={slot.href} target="_blank" rel="noreferrer noopener" className="flex min-h-[64px] items-center gap-3 rounded border border-white/25 bg-white/5 px-4 text-white no-underline hover:bg-white/10">
            {/* Placeholder plate. Drop the official artwork in at public/emblems/ and swap this
                for an <Image>; nothing here reproduces a government emblem. */}
            <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-dashed border-white/40 text-[0.5rem] font-bold uppercase leading-tight text-white/70" aria-hidden="true">Logo</span>
            <span>
              <span className="block text-sm font-semibold">{slot.label}</span>
              <span className="block text-xs text-blue-10">{slot.detail}</span>
            </span>
          </a>
        </li>)}
      </ul>
      <p className="mt-6 border-t border-white/20 pt-5 text-xs leading-relaxed text-blue-10">This independent prototype does not connect to Sarathi, Vahan, eChallan, DigiLocker, Aadhaar, 112, an insurer, a payment gateway, or any live government system. No government emblem, seal, or official logo is reproduced anywhere on this site.</p>
    </div></footer>
    <nav className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-3 md:hidden" aria-label="Mobile navigation"><MobileLink href="/" label="Home" icon={Home} active={pathname === "/"} /><MobileLink href="/services" label="Services" icon={FileText} active={pathname === "/services"} /><button className="flex min-h-[62px] flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold text-saffron" onClick={() => window.dispatchEvent(new CustomEvent("parivahan:assist"))}><Sparkles className="size-5" strokeWidth={1.75} aria-hidden="true" />Saathi</button><MobileLink href="/sos" label="SOS" icon={HeartPulse} active={pathname === "/sos"} /><MobileLink href="/account" label="Account" icon={CircleUserRound} active={pathname.startsWith("/account")} /></nav>
    <AssistDialog />
    <SathiLauncher />
  </>;
}

function FooterColumn({ title, items }: { title: string; items: string[][] }) { return <div><p className="font-bold text-white">{title}</p><ul className="mt-3 space-y-2 text-sm">{items.map(([label, href]) => <li key={href}><Link href={href} className="text-blue-10 hover:text-white">{label}</Link></li>)}</ul></div>; }
function MobileLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: typeof Home; active: boolean }) { return <Link href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-[62px] flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold no-underline", active ? "text-blue-70" : "text-ink-3")}><Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />{label}</Link>; }
