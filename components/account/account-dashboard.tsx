"use client";

import Link from "next/link";
import { Car, CheckCircle2, FileSearch, FileText, GraduationCap, HeartPulse, Plus, ReceiptText, ShieldAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { Card } from "@/components/ui/card";
import { VehicleRecordCard } from "@/components/vehicle/vehicle-record-card";
import { daysUntil, formatDate, openChallansFor, rupees } from "@/lib/personas";

/** Documents that expire soon, surfaced before the citizen has to think to look. */
function renewals(insuranceValidTo: string, pucValidTo: string | null, validPuc: boolean) {
  const items: Array<{ label: string; detail: string; urgent: boolean }> = [];
  const insurance = daysUntil(insuranceValidTo);
  if (insurance <= 90) items.push({ label: "Insurance", detail: insurance < 0 ? `Lapsed ${formatDate(insuranceValidTo)}` : `Expires ${formatDate(insuranceValidTo)}, in ${insurance} days`, urgent: insurance < 30 });
  if (!validPuc) items.push({ label: "PUC", detail: pucValidTo ? `Expired ${formatDate(pucValidTo)}` : "No valid certificate linked", urgent: true });
  else if (pucValidTo && daysUntil(pucValidTo) <= 60) items.push({ label: "PUC", detail: `Expires ${formatDate(pucValidTo)}`, urgent: false });
  return items;
}

export function AccountDashboard() {
  const state = useDemoState();
  const { persona, paidChallans, contestedChallans } = state;
  const open = openChallansFor(persona.vehicle.registrationNumber, { paidChallans, contestedChallans });
  const due = renewals(persona.vehicle.insuranceValidTo, persona.vehicle.pucValidTo, persona.vehicle.validPuc);

  return <div className="page-wrap section-space">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="eyebrow text-blue-70">My Account</span>
        <h1 className="mt-2 text-3xl font-bold">{persona.displayName}&rsquo;s Garage</h1>
        <p className="mt-2 text-ink-2">{persona.situation}</p>
      </div>
      <Link href="/sos" className={buttonVariants({ variant: "danger" })}><HeartPulse className="size-5" aria-hidden="true" />Open Golden Hour</Link>
    </div>

    {!state.signedIn && <div className="mt-7 rounded border border-amber bg-amber-10 p-5">
      <h2 className="font-bold text-amber">Viewing the demonstration account</h2>
      <p className="mt-1 text-sm text-ink-2">Sign in to complete the DigiLocker journey and add approved documents.</p>
      <Link href="/login" className={`${buttonVariants({ variant: "primary", size: "sm" })} mt-4`}>Sign In</Link>
    </div>}

    {(open.length > 0 || due.length > 0) && <section className="mt-7">
      <h2 className="eyebrow text-blue-70">Needs Your Attention</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {open.length > 0 && <Link href="/challans" className="flex gap-3 rounded border border-red bg-red-10 p-4 text-ink no-underline hover:shadow-2">
          <ShieldAlert className="size-6 shrink-0 text-red" aria-hidden="true" />
          <span>
            <span className="block font-semibold text-red">{open.length} open {open.length === 1 ? "challan" : "challans"} · {rupees.format(open.reduce((sum, item) => sum + item.amount, 0))}</span>
            <span className="mt-1 block text-sm text-ink-2">These block any ownership transfer until resolved.</span>
          </span>
        </Link>}
        {due.map((item) => <Link key={item.label} href="/vehicle/puc" className={`flex gap-3 rounded border p-4 text-ink no-underline hover:shadow-2 ${item.urgent ? "border-amber bg-amber-10" : "border-line bg-surface"}`}>
          <CheckCircle2 className={`size-6 shrink-0 ${item.urgent ? "text-amber" : "text-ink-3"}`} aria-hidden="true" />
          <span>
            <span className={`block font-semibold ${item.urgent ? "text-amber" : ""}`}>{item.label} renewal</span>
            <span className="mt-1 block text-sm text-ink-2">{item.detail}</span>
          </span>
        </Link>)}
      </div>
    </section>}

    <div className="mt-7 grid gap-5 lg:grid-cols-[1.4fr_.6fr]">
      <VehicleRecordCard persona={persona} />
      <div className="space-y-4">
        <Card className="p-6">
          <p className="eyebrow text-ink-3">Applications</p>
          <p className="mt-3 text-3xl font-bold text-blue-70">{state.learnerApplication ? 1 : 0}</p>
          <p className="text-sm text-ink-2">Active application thread</p>
          <Link href="/account/applications" className={`${buttonVariants({ variant: "secondary", size: "sm" })} mt-5 w-full`}>Open Applications</Link>
        </Card>
        <Card className="p-6">
          <p className="eyebrow text-ink-3">Vehicle Actions</p>
          <div className="mt-4 grid gap-2">
            <Link href="/vehicle/transfer" className={buttonVariants({ variant: "secondary", size: "sm" })}>Sell this vehicle</Link>
            <Link href="/vehicle/puc" className={buttonVariants({ variant: "quiet", size: "sm" })}>Find a PUC centre</Link>
          </div>
        </Card>
      </div>
    </div>

    <section className="mt-8">
      <div className="flex items-end justify-between gap-4">
        <div><span className="eyebrow text-blue-70">Documents</span><h2 className="mt-2 text-2xl font-bold">Ready When You Need Them</h2></div>
        <Link href="/login" className={buttonVariants({ variant: "quiet", size: "sm" })}><Plus className="size-4" aria-hidden="true" />Add from DigiLocker</Link>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {state.learnerIssued && <DocumentCard icon={GraduationCap} title="Digital Learner’s License" meta="Issued after passing · Valid 6 months" status="Available" />}
        {state.digilockerDocuments.map((document) => <DocumentCard key={document} icon={FileText} title={document} meta="Received with consent from mocked DigiLocker" status="Received" />)}
        {!state.learnerIssued && !state.digilockerDocuments.length && <Card className="col-span-full p-8 text-center">
          <FileText className="mx-auto size-8 text-ink-3" aria-hidden="true" />
          <h3 className="mt-3 font-semibold">No Documents Added Yet</h3>
          <p className="mt-1 text-sm text-ink-2">Complete DigiLocker consent or pass the learner test to add documents.</p>
        </Card>}
      </div>
    </section>

    <section className="mt-8 grid gap-4 sm:grid-cols-2">
      <Link href="/challans" className="rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 hover:border-blue-60">
        <ReceiptText className="size-6 text-blue-70" aria-hidden="true" />
        <h2 className="mt-3 font-semibold">Challan Inbox</h2>
        <p className="mt-1 text-sm text-ink-2">Paid status persists across this browser.</p>
      </Link>
      <Link href="/vehicle/lookup" className="rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 hover:border-blue-60">
        <Car className="size-6 text-green" aria-hidden="true" />
        <h2 className="mt-3 font-semibold">Public Vehicle Check</h2>
        <p className="mt-1 text-sm text-ink-2">Run a fresh rules check without signing in.</p>
      </Link>
      <Link href="/documents/check" className="rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 hover:border-blue-60 sm:col-span-2">
        <FileSearch className="size-6 text-blue-70" aria-hidden="true" />
        <h2 className="mt-3 font-semibold">Document Readiness Check</h2>
        <p className="mt-1 text-sm text-ink-2">Find a name or address mismatch before it costs you a second visit to the RTO.</p>
      </Link>
    </section>
  </div>;
}

function DocumentCard({ icon: Icon, title, meta, status }: { icon: typeof FileText; title: string; meta: string; status: string }) {
  return <Card className="p-5"><div className="flex items-start gap-3">
    <span className="grid size-11 shrink-0 place-items-center rounded bg-green-10 text-green"><Icon className="size-5" aria-hidden="true" /></span>
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-xs text-ink-3">{meta}</p>
      <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-green"><CheckCircle2 className="size-4" aria-hidden="true" />{status}</p>
    </div>
  </div></Card>;
}
