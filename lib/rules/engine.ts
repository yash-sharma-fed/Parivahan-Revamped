import { getCheckDefinition, getStatePack, inferRto, resolveFee } from "./packs";
import {
  LicenceRuleInputSchema,
  RuleReportSchema,
  VehicleRuleInputSchema,
  type CheckId,
  type LicenceRuleInput,
  type RuleCheckResult,
  type RuleReport,
  type VehicleRuleInput,
} from "./schema";

function toDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  const next = new Date(`${toDateOnly(date)}T00:00:00.000Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function normaliseName(value: string): string {
  return value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("en-IN");
}

function createResult(
  id: CheckId,
  failed: boolean,
  pack: ReturnType<typeof getStatePack>,
  vehicleClass?: VehicleRuleInput["vehicleClass"],
  customLeadTime?: [number, number],
): RuleCheckResult {
  const definition = getCheckDefinition(pack, id);
  const [minDays, maxDays] = customLeadTime ?? definition.leadTimeDays;
  return {
    id,
    status: failed ? "blocker" : "clear",
    label: definition.label,
    consequence: failed ? definition.consequence : "This check is clear and needs no action.",
    fixChannel: failed ? definition.fixChannel : "No action needed.",
    fee: failed ? resolveFee(pack, id, vehicleClass) : 0,
    leadTime: failed ? { minDays, maxDays } : { minDays: 0, maxDays: 0 },
  };
}

export function sortBlockersByLeadTime(checks: RuleCheckResult[]): RuleCheckResult[] {
  return checks
    .filter((check) => check.status !== "clear")
    .toSorted((left, right) =>
      right.leadTime.maxDays - left.leadTime.maxDays ||
      right.leadTime.minDays - left.leadTime.minDays ||
      left.id.localeCompare(right.id),
    );
}

export function projectFinishDate(checks: RuleCheckResult[], asOf: Date) {
  const blockers = sortBlockersByLeadTime(checks);
  const minDays = blockers.length ? Math.max(...blockers.map((item) => item.leadTime.minDays)) : 0;
  const maxDays = blockers.length ? Math.max(...blockers.map((item) => item.leadTime.maxDays)) : 0;
  return { minDays, maxDays, date: toDateOnly(addDays(asOf, maxDays)) };
}

function finishReport(
  stateCode: string,
  checks: RuleCheckResult[],
  asOf: Date,
  registrationNumber?: string,
): RuleReport {
  const pack = getStatePack(stateCode);
  const blockers = sortBlockersByLeadTime(checks);
  const projection = projectFinishDate(checks, asOf);
  return RuleReportSchema.parse({
    schemaVersion: 1,
    stateCode: pack.stateCode,
    stateName: pack.stateName,
    coverage: pack.coverage,
    coverageNote: pack.coverageNote,
    rto: registrationNumber ? inferRto(registrationNumber, pack) : null,
    checks,
    blockers,
    projectedFinishDate: projection.date,
    projectedLeadTime: { minDays: projection.minDays, maxDays: projection.maxDays },
  });
}

export function runVehicleChecks(rawInput: VehicleRuleInput, asOf = new Date()): RuleReport {
  const input = VehicleRuleInputSchema.parse(rawInput);
  const pack = getStatePack(input.stateCode);
  const checks = [
    createResult("puc_linked", !input.validPuc, pack, input.vehicleClass),
    createResult("mobile_matches", !input.recordPhoneMatches, pack, input.vehicleClass),
    createResult(
      "aadhaar_name_match",
      normaliseName(input.recordName) !== normaliseName(input.identityName),
      pack,
      input.vehicleClass,
    ),
    createResult("hypothecation_clear", input.hypothecationActive, pack, input.vehicleClass),
    createResult("challans_clear", input.outstandingChallans > 0, pack, input.vehicleClass),
    createResult(
      "digital_record_exists",
      input.registrationYear < 2010 && !input.digitalRecord,
      pack,
      input.vehicleClass,
    ),
    createResult("noc_required", input.stateCode !== input.transferToState, pack, input.vehicleClass),
  ];
  return finishReport(input.stateCode, checks, asOf, input.registrationNumber);
}

export function runLicenceChecks(rawInput: LicenceRuleInput, asOf = new Date()): RuleReport {
  const input = LicenceRuleInputSchema.parse(rawInput);
  const pack = getStatePack(input.stateCode);
  const issued = new Date(`${input.learnerIssuedOn}T00:00:00.000Z`);
  const ageDays = Math.max(0, Math.floor((asOf.getTime() - issued.getTime()) / 86_400_000));
  const remaining = Math.max(0, 30 - ageDays);
  const checks = [
    createResult("ll_age", ageDays < 30, pack, undefined, [remaining, remaining]),
    createResult(
      "aadhaar_name_match",
      normaliseName(input.recordName) !== normaliseName(input.identityName),
      pack,
    ),
  ];
  return finishReport(input.stateCode, checks, asOf);
}
