import { NextResponse } from "next/server";
import { z } from "zod";
import citizens from "@/data/citizens.json";

const CitizensSchema = z.array(z.object({
  id: z.string(),
  displayName: z.string(),
  scenario: z.string(),
  stateCode: z.string().length(2),
  vehicle: z.object({
    registrationNumber: z.string(),
    makeModel: z.string(),
    vehicleClass: z.enum(["motorcycle", "car", "electric"]),
    registrationYear: z.number(),
  }).passthrough(),
  licence: z.object({ licenceNumber: z.string() }).passthrough(),
}));

export async function GET() {
  return NextResponse.json({ data: CitizensSchema.parse(citizens) });
}
