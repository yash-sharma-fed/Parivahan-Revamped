import { z } from "zod";

export const CheckIdSchema = z.enum([
  "puc_linked",
  "mobile_matches",
  "aadhaar_name_match",
  "hypothecation_clear",
  "challans_clear",
  "digital_record_exists",
  "noc_required",
  "ll_age",
]);

export type CheckId = z.infer<typeof CheckIdSchema>;

const FeeKeySchema = z.enum([
  "learnerLicenceIssue",
  "learnerTest",
  "drivingTest",
  "drivingLicenceIssue",
  "hypothecationTermination",
  "ownershipTransferMotorcycle",
  "ownershipTransferCar",
  "noc",
  "recordBacklogEntry",
  "pucMotorcycle",
  "pucCar",
]);

export const BaseCheckDefinitionSchema = z.object({
  label: z.string().min(1),
  consequence: z.string().min(1),
  fixChannel: z.string().min(1),
  fee: z.number().nonnegative().optional(),
  feeKey: FeeKeySchema.optional(),
  leadTimeDays: z.tuple([z.number().nonnegative(), z.number().nonnegative()]),
});

export const StatePackSchema = z.object({
  schemaVersion: z.literal(1),
  effectiveFrom: z.iso.date(),
  stateCode: z.string().length(2).or(z.literal("GEN")),
  stateName: z.string(),
  coverage: z.enum(["encoded", "generic"]),
  coverageNote: z.string(),
  rtoPrefixes: z.record(z.string(), z.string()),
  fees: z.record(FeeKeySchema, z.number().nonnegative()),
  checks: z.record(CheckIdSchema, BaseCheckDefinitionSchema).optional(),
  leadTimeOverrides: z.partialRecord(CheckIdSchema, z.tuple([z.number().nonnegative(), z.number().nonnegative()])).optional(),
});

export const VehicleRuleInputSchema = z.object({
  stateCode: z.string().length(2),
  registrationNumber: z.string().regex(/^[A-Z]{2}\d{2}[A-Z]{1,3}\d{4}$/),
  vehicleClass: z.enum(["motorcycle", "car", "electric"]),
  registrationYear: z.number().int().min(1950).max(2100),
  validPuc: z.boolean(),
  recordPhoneMatches: z.boolean(),
  recordName: z.string().min(2),
  identityName: z.string().min(2),
  hypothecationActive: z.boolean(),
  outstandingChallans: z.number().int().nonnegative(),
  digitalRecord: z.boolean(),
  transferToState: z.string().length(2),
});

export const LicenceRuleInputSchema = z.object({
  stateCode: z.string().length(2),
  learnerIssuedOn: z.iso.date(),
  recordName: z.string().min(2),
  identityName: z.string().min(2),
  drivingSchoolCertificate: z.boolean(),
});

export const RuleCheckResultSchema = z.object({
  id: CheckIdSchema,
  status: z.enum(["clear", "blocker", "action"]),
  label: z.string(),
  consequence: z.string(),
  fixChannel: z.string(),
  fee: z.number().nonnegative(),
  leadTime: z.object({ minDays: z.number().nonnegative(), maxDays: z.number().nonnegative() }),
});

export const RuleReportSchema = z.object({
  schemaVersion: z.literal(1),
  stateCode: z.string(),
  stateName: z.string(),
  coverage: z.enum(["encoded", "generic"]),
  coverageNote: z.string(),
  rto: z.string().nullable(),
  checks: z.array(RuleCheckResultSchema),
  blockers: z.array(RuleCheckResultSchema),
  projectedFinishDate: z.iso.date(),
  projectedLeadTime: z.object({ minDays: z.number(), maxDays: z.number() }),
});

export type StatePack = z.infer<typeof StatePackSchema>;
export type VehicleRuleInput = z.infer<typeof VehicleRuleInputSchema>;
export type LicenceRuleInput = z.infer<typeof LicenceRuleInputSchema>;
export type RuleCheckResult = z.infer<typeof RuleCheckResultSchema>;
export type RuleReport = z.infer<typeof RuleReportSchema>;
