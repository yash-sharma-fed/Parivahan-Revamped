"use client";

import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { useDemoState } from "@/components/state/demo-state";
import { challansFor, daysUntil, formatDate, formatPlate, rupees } from "@/lib/personas";

export function ChallanInbox() {
  const state = useDemoState();
  const { persona, paidChallans, contestedChallans } = state;
  const challans = challansFor(persona.vehicle.registrationNumber);
  const open = challans.filter((challan) => !paidChallans.includes(challan.id));
  const totalDue = open.reduce((sum, challan) => sum + challan.amount, 0);

  if (challans.length === 0) return <div className="rounded-lg border border-green/40 bg-green-10 p-8 text-center">
    <ShieldCheck className="mx-auto size-10 text-green" aria-hidden="true" />
    <h2 className="mt-3 text-xl font-bold text-green">No challans against {formatPlate(persona.vehicle.registrationNumber)}</h2>
    <p className="mt-2 text-sm text-ink-2">Nothing is holding this vehicle back from transfer or renewal.</p>
  </div>;

  return <div className="space-y-4">
    <div className={`flex flex-wrap items-center justify-between gap-4 rounded-lg border p-5 ${open.length ? "border-red bg-red-10" : "border-green bg-green-10"}`}>
      <div>
        <p className="eyebrow text-ink-3">{persona.displayName} · {formatPlate(persona.vehicle.registrationNumber)}</p>
        <p className={`mt-1 text-xl font-bold ${open.length ? "text-red" : "text-green"}`}>
          {open.length ? `${rupees.format(totalDue)} across ${open.length} open ${open.length === 1 ? "challan" : "challans"}` : "All challans resolved"}
        </p>
        <p className="mt-1 text-sm text-ink-2">
          {open.length ? "Open challans block ownership transfer until they are closed." : "This vehicle is clear for transfer."}
        </p>
      </div>
      {open.length > 0 && <Link href="/vehicle/transfer" className="font-semibold">See the transfer check</Link>}
    </div>

    {challans.map((challan) => {
      const paid = paidChallans.includes(challan.id);
      const contested = contestedChallans.includes(challan.id);
      const overdue = !paid && daysUntil(challan.dueBy) < 0;
      const status = paid ? "Paid" : contested ? "Contested" : overdue ? "Overdue" : challan.confidence === "low" ? "Review evidence" : "Payment due";
      const tone = paid ? "green" : contested ? "blue" : overdue ? "red" : challan.confidence === "low" ? "amber" : "red";
      const chip = { green: "bg-green-10 text-green", blue: "bg-blue-10 text-blue-70", amber: "bg-amber-10 text-amber", red: "bg-red-10 text-red" }[tone];

      return <Link
        key={challan.id}
        href={`/challans/${challan.id}`}
        className="flex flex-col gap-4 rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 hover:border-blue-60 sm:flex-row sm:items-center"
      >
        <span className={`grid size-12 shrink-0 place-items-center rounded ${chip}`}>
          {paid ? <CheckCircle2 className="size-6" aria-hidden="true" /> : <Camera className="size-6" aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold">{challan.offence}</h2>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${chip}`}>{status}</span>
          </div>
          <p className="mono mt-1 text-xs text-ink-3">{challan.id} · {formatPlate(challan.registrationNumber)}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-2">
            <span className="inline-flex items-center gap-1"><MapPin className="size-4" aria-hidden="true" />{challan.location}</span>
            {!paid && <span className={overdue ? "font-semibold text-red" : ""}>
              {overdue ? `Overdue since ${formatDate(challan.dueBy)}` : `Due ${formatDate(challan.dueBy)}`}
            </span>}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
          <p className={`mono text-lg font-bold ${paid ? "text-green" : "text-red"}`}>{rupees.format(challan.amount)}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-70">
            {paid ? "View receipt" : "Review options"}<ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>;
    })}
  </div>;
}
