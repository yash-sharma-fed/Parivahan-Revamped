import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { RuleCheckRequestSchema, RuleCheckResponseSchema } from "@/lib/api/schemas";
import { runLicenceChecks, runVehicleChecks } from "@/lib/rules";

export async function POST(request: Request) {
  try {
    const body = RuleCheckRequestSchema.parse(await request.json());
    const asOf = body.asOf ? new Date(`${body.asOf}T00:00:00.000Z`) : new Date();
    const report = body.kind === "vehicle"
      ? runVehicleChecks(body.input, asOf)
      : runLicenceChecks(body.input, asOf);
    return NextResponse.json(RuleCheckResponseSchema.parse({ data: report }));
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: { code: "INVALID_RULE_INPUT", message: "Check the highlighted details and try again.", fields: error.flatten().fieldErrors } },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: { code: "RULE_CHECK_FAILED", message: "The check could not run. Retry or use the state help channel." } },
      { status: 500 },
    );
  }
}
