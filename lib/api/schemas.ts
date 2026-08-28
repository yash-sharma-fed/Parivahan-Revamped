import { z } from "zod";
import { LicenceRuleInputSchema, RuleReportSchema, VehicleRuleInputSchema } from "@/lib/rules/schema";

export const RuleCheckRequestSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("vehicle"), input: VehicleRuleInputSchema, asOf: z.iso.date().optional() }),
  z.object({ kind: z.literal("licence"), input: LicenceRuleInputSchema, asOf: z.iso.date().optional() }),
]);

export const RuleCheckResponseSchema = z.object({ data: RuleReportSchema });

export const ApiErrorSchema = z.object({
  error: z.object({ code: z.string(), message: z.string(), fields: z.record(z.string(), z.array(z.string())).optional() }),
});
