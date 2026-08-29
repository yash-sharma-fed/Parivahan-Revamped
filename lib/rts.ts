import { getRegion } from "@/lib/locale/regions";

/**
 * Right to Services guarantees.
 *
 * Most states have a time-bound service delivery law: Karnataka's Sakala Act 2011, Delhi's
 * Right of Citizen to Time Bound Delivery of Services Act 2011, and equivalents elsewhere.
 * They already promise a date. Almost no portal shows it, so a citizen has no way of
 * knowing when an office has passed its own deadline, which is exactly when escalation
 * becomes justified.
 *
 * Durations below follow the Citizen Charter timelines published under the Motor Vehicles
 * Act and Central Motor Vehicle Rules. States with their own named legislation are labelled
 * with it; the rest fall back to the central charter and say so.
 */

export type RtsServiceKey =
  | "learner-licence" | "driving-licence" | "licence-renewal" | "licence-address"
  | "duplicate-licence" | "vehicle-transfer" | "noc" | "duplicate-rc";

type Guarantee = { workingDays: number; label: string };

/** Central Citizen Charter timelines, in working days. */
const CENTRAL: Record<RtsServiceKey, Guarantee> = {
  "learner-licence": { workingDays: 7, label: "Learner’s license, after passing the test" },
  "driving-licence": { workingDays: 30, label: "Driving license, after the test" },
  "licence-renewal": { workingDays: 30, label: "License renewal" },
  "licence-address": { workingDays: 30, label: "Change of address on a license" },
  "duplicate-licence": { workingDays: 30, label: "Duplicate driving license" },
  "vehicle-transfer": { workingDays: 30, label: "Transfer of ownership" },
  noc: { workingDays: 30, label: "No objection certificate" },
  "duplicate-rc": { workingDays: 30, label: "Duplicate registration certificate" },
};

/** States whose own legislation names the guarantee. */
const STATE_ACTS: Record<string, string> = {
  KA: "Karnataka Sakala Services Act, 2011",
  DL: "Delhi (Right of Citizen to Time Bound Delivery of Services) Act, 2011",
  MH: "Maharashtra Right to Public Services Act, 2015",
  RJ: "Rajasthan Guaranteed Delivery of Public Services Act, 2011",
  PB: "Punjab Right to Service Act, 2011",
  MP: "Madhya Pradesh Lok Sewaon Ke Pradan Ki Guarantee Adhiniyam, 2010",
  BR: "Bihar Right to Public Services Act, 2011",
  UP: "Uttar Pradesh Janhit Guarantee Adhiniyam, 2011",
};

export type RtsCommitment = {
  service: RtsServiceKey;
  label: string;
  workingDays: number;
  /** ISO date the office has committed to, excluding weekends. */
  guaranteedBy: string;
  /** The named law, or the central charter when the state has none encoded. */
  authority: string;
  /** True when the guarantee comes from a state act rather than the central charter. */
  stateBacked: boolean;
};

/** Adds working days, skipping Saturdays and Sundays. */
function addWorkingDays(from: Date, days: number): Date {
  const result = new Date(`${from.toISOString().slice(0, 10)}T00:00:00.000Z`);
  let added = 0;
  while (added < days) {
    result.setUTCDate(result.getUTCDate() + 1);
    const day = result.getUTCDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return result;
}

/**
 * The date an office has committed to for this service in this state, computed from the
 * day the application was filed.
 */
export function commitmentFor(service: RtsServiceKey, regionCode: string, filedOn: Date = new Date()): RtsCommitment {
  const base = CENTRAL[service];
  const act = STATE_ACTS[regionCode.toUpperCase()];
  return {
    service,
    label: base.label,
    workingDays: base.workingDays,
    guaranteedBy: addWorkingDays(filedOn, base.workingDays).toISOString().slice(0, 10),
    authority: act ?? `Citizen Charter under the Motor Vehicles Act, for ${getRegion(regionCode).name}`,
    stateBacked: Boolean(act),
  };
}

export type CommitmentStatus = {
  /** Positive while time remains, negative once the date has passed. */
  daysRemaining: number;
  overdue: boolean;
  /** Fraction of the window consumed, clamped to 0 to 1. */
  elapsed: number;
};

export function commitmentStatus(commitment: RtsCommitment, filedOn: Date, asOf: Date = new Date()): CommitmentStatus {
  const target = new Date(`${commitment.guaranteedBy}T00:00:00.000Z`).getTime();
  const today = new Date(`${asOf.toISOString().slice(0, 10)}T00:00:00.000Z`).getTime();
  const start = new Date(`${filedOn.toISOString().slice(0, 10)}T00:00:00.000Z`).getTime();
  const daysRemaining = Math.round((target - today) / 86_400_000);
  const span = Math.max(1, target - start);
  return {
    daysRemaining,
    overdue: daysRemaining < 0,
    elapsed: Math.min(1, Math.max(0, (today - start) / span)),
  };
}

export function formatCommitmentDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
    .format(new Date(`${iso}T00:00:00.000Z`));
}
