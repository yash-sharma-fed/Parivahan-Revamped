"use client";

import { CalendarClock, Check, CheckCircle2, ChevronDown, Clock3, ShieldAlert, Wallet } from "lucide-react";
import { useState } from "react";
import { rupees } from "@/lib/personas";
import type { RuleReport } from "@/lib/rules/schema";

function leadLabel(min: number, max: number) {
  if (max === 0) return "Same day";
  if (min === 0) return `Up to ${max} day${max === 1 ? "" : "s"}`;
  if (min === max) return `${max} day${max === 1 ? "" : "s"}`;
  return `${min} to ${max} days`;
}

/**
 * Renders a rules verdict the way a citizen reads it: what is blocking me, in the order
 * I should start it, what it costs, and the date everything can realistically be done.
 * Cleared checks collapse into a single line so blockers are never buried among them.
 */
export function RuleReportView({ report, subject = "this vehicle" }: { report: RuleReport; subject?: string }) {
  const [showClear, setShowClear] = useState(false);
  const clear = report.checks.filter((check) => check.status === "clear");
  const blockers = report.blockers;
  const totalFee = blockers.reduce((sum, check) => sum + check.fee, 0);
  const finish = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" })
    .format(new Date(`${report.projectedFinishDate}T00:00:00+05:30`));

  return <section aria-live="polite" className="space-y-4">
    {blockers.length === 0
      ? <div className="flex items-start gap-4 rounded-lg border-2 border-green bg-green-10 p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green text-white"><Check className="size-6" strokeWidth={2.5} aria-hidden="true" /></span>
          <div>
            <h2 className="text-xl font-bold text-green">Nothing is blocking {subject}</h2>
            <p className="mt-1 text-sm text-ink-2">All {report.checks.length} checks are clear, so online services can proceed today.</p>
          </div>
        </div>
      : <div className="rounded-lg border-2 border-red bg-surface shadow-2">
          <div className="flex items-start gap-4 border-b border-line bg-red-10 p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-red text-white"><ShieldAlert className="size-6" strokeWidth={2} aria-hidden="true" /></span>
            <div className="min-w-0">
              <h2 className="text-xl font-bold text-red">{blockers.length} {blockers.length === 1 ? "thing is" : "things are"} blocking {subject}</h2>
              <p className="mt-1 text-sm text-ink-2">Listed longest-first. Starting the slowest one today is what moves the finish date.</p>
            </div>
          </div>
          <ol className="divide-y divide-line">
            {blockers.map((check, index) => <li key={check.id} className="flex gap-4 p-5">
              <span className="mono grid size-8 shrink-0 place-items-center rounded-full bg-red text-sm font-bold text-white" aria-hidden="true">{index + 1}</span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{check.label}</h3>
                <p className="mt-1 text-sm text-ink-2">{check.consequence}</p>
                <p className="mt-2 text-sm"><b>Next:</b> {check.fixChannel}</p>
                <div className="mono mt-3 flex flex-wrap gap-4 text-xs text-ink-3">
                  <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" aria-hidden="true" /><b className="text-ink">{leadLabel(check.leadTime.minDays, check.leadTime.maxDays)}</b></span>
                  <span className="inline-flex items-center gap-1"><Wallet className="size-3.5" aria-hidden="true" /><b className="text-ink">{check.fee > 0 ? rupees.format(check.fee) : "No fee"}</b></span>
                </div>
              </div>
            </li>)}
          </ol>
        </div>}

    {clear.length > 0 && <div className="rounded border border-green/40 bg-green-10">
      <button
        className="flex min-h-[52px] w-full items-center gap-2 px-5 text-left font-semibold text-green"
        aria-expanded={showClear}
        onClick={() => setShowClear((value) => !value)}
      >
        <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
        {clear.length} {clear.length === 1 ? "check is" : "checks are"} already clear
        <ChevronDown className={`ml-auto size-5 transition-transform ${showClear ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {showClear && <ul className="grid gap-x-6 gap-y-1 border-t border-green/25 px-5 py-4 text-sm text-ink-2 sm:grid-cols-2">
        {clear.map((check) => <li key={check.id} className="flex items-start gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-green" strokeWidth={2.5} aria-hidden="true" />{check.label}
        </li>)}
      </ul>}
    </div>}

    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded border border-blue-10 bg-blue-05 p-5">
        <p className="eyebrow flex items-center gap-1.5 text-blue-70"><CalendarClock className="size-4" aria-hidden="true" />Realistic Finish</p>
        <p className="mt-2 text-xl font-bold">{finish}</p>
        <p className="mt-1 text-sm text-ink-2">
          {blockers.length === 0
            ? "No waiting period applies."
            : `Driven by the longest blocker at up to ${report.projectedLeadTime.maxDays} days. Clearing items recomputes this date.`}
        </p>
      </div>
      <div className="rounded border border-line bg-surface p-5">
        <p className="eyebrow flex items-center gap-1.5 text-ink-3"><Wallet className="size-4" aria-hidden="true" />Fees to Clear Blockers</p>
        <p className="mono mt-2 text-xl font-bold">{totalFee > 0 ? rupees.format(totalFee) : "No fee"}</p>
        <p className="mt-1 text-sm text-ink-2">{report.stateName} {report.coverage === "encoded" ? "rates are encoded in the rule pack." : "is not encoded, so central guidance is shown."}</p>
      </div>
    </div>
  </section>;
}
