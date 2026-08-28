"use client";

import { AlertTriangle, CalendarCheck, Scale } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";
import { commitmentFor, commitmentStatus, formatCommitmentDate, type RtsServiceKey } from "@/lib/rts";
import { cn } from "@/lib/utils/cn";

/**
 * The date the office has committed to under the state's Right to Services law, with a
 * counter that flips to overdue.
 *
 * The guarantee already exists in law. Showing it turns "your application is pending" into
 * a checkable promise, and tells a citizen the exact day escalation becomes justified.
 */
export function ServiceGuarantee({
  service, filedOn, applicationId, variant = "card",
}: {
  service: RtsServiceKey;
  /** ISO date the application was filed. */
  filedOn: string;
  applicationId?: string;
  variant?: "card" | "inline";
}) {
  const { region } = useLocale();
  const filed = new Date(`${filedOn}T00:00:00.000Z`);
  const commitment = commitmentFor(service, region.code, filed);
  const status = commitmentStatus(commitment, filed);

  const tone = status.overdue
    ? { border: "border-red", bg: "bg-red-10", ink: "text-red", bar: "bg-red" }
    : status.daysRemaining <= 3
      ? { border: "border-amber", bg: "bg-amber-10", ink: "text-amber", bar: "bg-amber" }
      : { border: "border-green/50", bg: "bg-green-10", ink: "text-green", bar: "bg-green" };

  const counter = status.overdue
    ? `${Math.abs(status.daysRemaining)} ${Math.abs(status.daysRemaining) === 1 ? "day" : "days"} overdue`
    : `${status.daysRemaining} ${status.daysRemaining === 1 ? "day" : "days"} remaining`;

  if (variant === "inline") return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", tone.bg, tone.ink)}>
    {status.overdue && <AlertTriangle className="size-3.5" aria-hidden="true" />}
    {counter}
  </span>;

  return <section className={cn("rounded-lg border-2 p-5", tone.border, tone.bg)}>
    <div className="flex flex-wrap items-start justify-between gap-4">
      {applicationId && <div>
        <p className="text-[0.66rem] font-bold uppercase tracking-[.09em] text-ink-3">Application number</p>
        <p className="mono mt-1 text-lg font-bold">{applicationId}</p>
      </div>}
      <div className={applicationId ? "sm:text-right" : ""}>
        <p className="flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[.09em] text-ink-3">
          <CalendarCheck className="size-3.5" aria-hidden="true" />Guaranteed by
        </p>
        <p className="mono mt-1 text-lg font-bold">{formatCommitmentDate(commitment.guaranteedBy)}</p>
      </div>
    </div>

    <div className="mt-4">
      <div className="flex items-center justify-between gap-3">
        <p className={cn("font-bold", tone.ink)} aria-live="polite">{counter}</p>
        <p className="mono text-xs text-ink-2">{commitment.workingDays} working days</p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white" role="presentation">
        <div className={cn("h-full rounded-full transition-[width] duration-500", tone.bar)} style={{ width: `${Math.round(status.elapsed * 100)}%` }} />
      </div>
    </div>

    <p className="mt-4 flex gap-2 border-t border-ink/10 pt-3 text-xs text-ink-2">
      <Scale className="size-4 shrink-0" aria-hidden="true" />
      <span>
        {commitment.stateBacked
          ? <>This date is a legal commitment under the <b className="text-ink">{commitment.authority}</b>.</>
          : <>{region.name} has no encoded state act here, so this follows the {commitment.authority}.</>}
        {status.overdue && <> The commitment has passed, which is grounds to escalate.</>}
      </span>
    </p>
  </section>;
}
