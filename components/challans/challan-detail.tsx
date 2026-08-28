"use client";

import Link from "next/link";
import { AlertTriangle, CalendarClock, Check, CheckCircle2, CreditCard, Download, Gavel, Hourglass, ShieldQuestion } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { EvidenceFrame } from "./evidence-frame";
import challans from "@/data/challans.json";
import { daysUntil, formatDate, formatPlate, rupees, type Challan } from "@/lib/personas";

const NEXT_LOK_ADALAT = "2026-11-14";

type Path = {
  id: "pay" | "contest" | "lok" | "plate";
  icon: typeof CreditCard;
  title: string;
  cost: string;
  when: string;
  vehicle: "clears" | "held";
  copy: string;
  href?: string;
};

function paths(challan: Challan): Path[] {
  return [
    {
      id: "pay", icon: CreditCard, title: "Pay now",
      cost: rupees.format(challan.amount), when: "Closes today", vehicle: "clears",
      copy: "Ends the matter immediately and releases the vehicle for transfer or sale.",
      href: `/challans/${challan.id}/pay`,
    },
    {
      id: "contest", icon: Gavel, title: "Contest at the virtual court",
      cost: "No filing fee", when: "Hearing in 4 to 6 weeks", vehicle: "held",
      copy: "You keep the right to explain. If the challan is upheld you still pay the full amount.",
      href: `/challans/${challan.id}/contest`,
    },
    {
      id: "lok", icon: CalendarClock, title: "Wait for Lok Adalat",
      cost: `Typically ${rupees.format(challan.lokAdalatTypical)}`, when: `Next sitting ${formatDate(NEXT_LOK_ADALAT)}`, vehicle: "held",
      copy: "Settlements are usually reduced, but the challan stays open until the sitting.",
    },
    {
      id: "plate", icon: ShieldQuestion, title: "Not my vehicle",
      cost: "No fee", when: "Review in 7 to 14 days", vehicle: "held",
      copy: "For a plate misread. Attach a clear image of your vehicle and the registration document.",
      href: `/challans/${challan.id}/contest?reason=plate`,
    },
  ];
}

export function ChallanDetail({ id }: { id: string }) {
  const item = (challans.find((challan) => challan.id === id) ?? challans[0]!) as Challan;
  const state = useDemoState();
  const paid = state.paidChallans.includes(item.id);
  const contested = state.contestedChallans.includes(item.id);
  const [openPath, setOpenPath] = useState<Path["id"] | null>(null);
  const daysLeft = daysUntil(item.dueBy);
  const overdue = daysLeft < 0;

  if (paid) return <ReceiptSummary id={item.id} amount={item.amount} />;

  return <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
    <div className="space-y-5">
      <section className="rounded-lg border border-line bg-surface shadow-1">
        <div className="flex flex-wrap items-start justify-between gap-3 p-6 pb-4">
          <div>
            <p className="eyebrow text-ink-3">Challan Detail</p>
            <h1 className="mono mt-2 text-xl font-bold">{item.id}</h1>
          </div>
          <span className="mono rounded-full bg-red-10 px-3 py-1 font-bold text-red">{rupees.format(item.amount)}</span>
        </div>
        <dl className="divide-y divide-line border-t border-line px-6">
          <Row label="Offence" value={item.offence} />
          <Row label="Recorded under" value={item.section} />
          <Row label="Vehicle" value={formatPlate(item.registrationNumber)} mono />
          <Row label="Time" value={new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(item.occurredAt))} />
          <Row label="Location" value={item.location} />
        </dl>
        <div className={`m-4 flex items-start gap-2 rounded border p-3 text-sm ${overdue ? "border-red bg-red-10" : "border-amber bg-amber-10"}`}>
          <AlertTriangle className={`mt-0.5 size-4 shrink-0 ${overdue ? "text-red" : "text-amber"}`} aria-hidden="true" />
          <p className={overdue ? "font-semibold text-red" : "text-ink-2"}>
            {overdue
              ? `Overdue since ${formatDate(item.dueBy)}. A late fee of ${rupees.format(item.lateFee)} now applies.`
              : <>Due {formatDate(item.dueBy)}, <b>{daysLeft} days</b> from today. A late fee of {rupees.format(item.lateFee)} applies after that.</>}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-line bg-surface shadow-1">
        <EvidenceFrame challan={item} />
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">What the camera claims</h2>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.confidence === "low" ? "bg-amber-10 text-amber" : "bg-green-10 text-green"}`}>
              {Math.round(item.confidenceScore * 100)}% confidence
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-2">{item.evidence}</p>
          {item.plateRead !== item.registrationNumber && <div className="mt-3 rounded border border-amber bg-amber-10 p-3">
            <p className="text-sm font-bold text-amber">The camera read a different plate than your record.</p>
            <dl className="mt-3 space-y-1.5">
              <PlateDiff label="Camera read" value={item.plateRead} against={item.registrationNumber} />
              <PlateDiff label="Your record" value={item.registrationNumber} against={item.plateRead} />
            </dl>
            <p className="mt-3 text-sm text-ink-2">The highlighted character is the only difference. That is grounds to use the &ldquo;Not my vehicle&rdquo; route rather than paying.</p>
          </div>}
        </div>
      </section>
    </div>

    <aside className="rounded-lg border border-line bg-surface p-6 shadow-1">
      <p className="eyebrow text-blue-70">Choose by Consequence</p>
      <h2 className="mt-2 text-xl font-bold">4 ways to resolve this</h2>
      <p className="mt-1 text-sm text-ink-2">Compare what each one costs, how long it takes, and whether your vehicle stays blocked.</p>

      <ul className="mt-5 space-y-3">
        {paths(item).map((path) => {
          const open = openPath === path.id;
          return <li key={path.id} className="rounded border border-line">
            <button
              className="flex w-full gap-3 p-4 text-left hover:bg-blue-05"
              aria-expanded={open}
              onClick={() => setOpenPath(open ? null : path.id)}
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded ${path.vehicle === "clears" ? "bg-green-10 text-green" : "bg-blue-10 text-blue-70"}`}>
                <path.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{path.title}</span>
                <span className="mono mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-2">
                  <b className="text-ink">{path.cost}</b>
                  <span>{path.when}</span>
                </span>
                <span className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${path.vehicle === "clears" ? "text-green" : "text-amber"}`}>
                  {path.vehicle === "clears" ? <><Check className="size-3.5" aria-hidden="true" />Vehicle clears for sale</> : <><AlertTriangle className="size-3.5" aria-hidden="true" />Vehicle stays blocked</>}
                </span>
              </span>
            </button>
            {open && <div className="border-t border-line bg-bg p-4">
              <p className="text-sm text-ink-2">{path.copy}</p>
              {path.href
                ? <Link href={path.href} className={`${buttonVariants({ variant: "primary", size: "sm" })} mt-3`}>{path.title}</Link>
                : <p className="mt-3 rounded border border-green/40 bg-green-10 p-3 text-sm">
                    <b className="text-green">Next demo sitting: {formatDate(NEXT_LOK_ADALAT)}</b>
                    <span className="mt-1 block text-ink-2">
                      Waiting saves about {rupees.format(item.amount - item.lokAdalatTypical)} but keeps the vehicle held for {daysUntil(NEXT_LOK_ADALAT)} more days.
                    </span>
                  </p>}
            </div>}
          </li>;
        })}
      </ul>

      {contested && <p className="mt-4 rounded bg-blue-10 p-3 text-sm font-semibold text-blue-70">A virtual court acknowledgement is already recorded.</p>}

      <section className="mt-6 rounded border border-line bg-bg p-5">
        <h3 className="flex items-center gap-2 font-semibold"><Hourglass className="size-4 text-ink-2" aria-hidden="true" />If you do nothing</h3>
        <ol className="mt-3 space-y-3">
          {[
            { when: `${formatDate(item.dueBy)}`, what: `Late fee of ${rupees.format(item.lateFee)} is added, taking the total to ${rupees.format(item.amount + item.lateFee)}.`, tone: "amber" },
            { when: "Any transfer attempt", what: "The vehicle stays blocked for sale or ownership transfer while the challan is open.", tone: "amber" },
            { when: "Repeated non-payment", what: "The case can be referred to a traffic court, which may summon the registered owner.", tone: "red" },
          ].map((step) => <li key={step.when} className="flex gap-3">
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${step.tone === "red" ? "bg-red" : "bg-amber"}`} aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">{step.when}</span>
              <span className="block text-sm text-ink-2">{step.what}</span>
            </span>
          </li>)}
        </ol>
        <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">Escalation steps are illustrative for this prototype and are not legal advice.</p>
      </section>
    </aside>
  </div>;
}

/**
 * Prints a plate character by character, ringing the positions that differ from the other
 * reading. Zero and capital O are near-identical in most faces, so the difference has to be
 * marked rather than left for the reader to spot.
 */
function PlateDiff({ label, value, against }: { label: string; value: string; against: string }) {
  return <div className="flex flex-wrap items-center gap-2">
    <dt className="w-24 shrink-0 text-xs text-ink-2">{label}</dt>
    <dd className="flex gap-0.5">
      {[...value].map((character, index) => {
        const differs = character !== against[index];
        return <span
          key={`${index}-${character}`}
          className={`mono grid size-6 place-items-center rounded text-sm font-bold ${differs ? "bg-red text-white" : "bg-white text-ink"}`}
        >
          {character}
          {differs && <span className="sr-only"> (differs)</span>}
        </span>;
      })}
    </dd>
  </div>;
}

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return <div className="flex justify-between gap-4 py-3">
    <dt className="text-ink-2">{label}</dt>
    <dd className={`text-right font-semibold ${mono ? "mono" : ""}`}>{value}</dd>
  </div>;
}

function ReceiptSummary({ id, amount }: { id: string; amount: number }) {
  return <div className="mx-auto max-w-2xl rounded-lg border border-green bg-green-10 p-8 text-center">
    <CheckCircle2 className="mx-auto size-12 text-green" aria-hidden="true" />
    <h1 className="mt-4 text-2xl font-bold">Challan Paid</h1>
    <p className="mt-2 text-ink-2">The synthetic challan is closed and the vehicle transfer check is clear.</p>
    <p className="mono mt-4 rounded bg-white p-3">UTR-DEMO-20260828-0000</p>
    <p className="mono mt-2 font-bold">{rupees.format(amount)}</p>
    <div className="mt-6 flex flex-col gap-2 sm:flex-row">
      <Button className="flex-1" onClick={() => downloadReceipt(id, amount)}><Download className="size-5" aria-hidden="true" />Download Receipt</Button>
      <Link href="/challans" className={`${buttonVariants({ variant: "secondary" })} flex-1`}>Back to Inbox</Link>
    </div>
  </div>;
}

export function downloadReceipt(id: string, amount: number) {
  const content = `Prototype challan receipt\nChallan: ${id}\nAmount: INR ${amount}\nUTR: UTR-DEMO-20260828-0000\nNo real payment occurred.`;
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${id}-prototype-receipt.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
