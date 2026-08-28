import citizens from "@/data/citizens.json";
import challans from "@/data/challans.json";
import type { VehicleRuleInput } from "@/lib/rules/schema";

export type Persona = (typeof citizens)[number];
export type Challan = (typeof challans)[number];

export const personas: readonly Persona[] = citizens;
export const DEFAULT_PERSONA_ID = "citizen-clean";

/** Resolve a persona by id, falling back to the default demo citizen. */
export function getPersona(id: string | null | undefined): Persona {
  return personas.find((persona) => persona.id === id) ?? personas[0]!;
}

/** Resolve a persona from a registration number, ignoring spacing and case. */
export function getPersonaByRegistration(registration: string): Persona | undefined {
  const clean = registration.replace(/\s/g, "").toUpperCase();
  return personas.find((persona) => persona.vehicle.registrationNumber === clean);
}

/** Every challan recorded against a registration number, newest first. */
export function challansFor(registration: string): readonly Challan[] {
  const clean = registration.replace(/\s/g, "").toUpperCase();
  return challans
    .filter((challan) => challan.registrationNumber === clean)
    .toSorted((left, right) => right.occurredAt.localeCompare(left.occurredAt));
}

export type ResolutionState = { paidChallans: readonly string[]; contestedChallans: readonly string[] };

/**
 * Challans that still block a transfer. Paying closes a challan; contesting moves it
 * to the virtual court but leaves the vehicle held, which is the point citizens miss.
 */
export function openChallansFor(registration: string, state: ResolutionState): readonly Challan[] {
  return challansFor(registration).filter((challan) => !state.paidChallans.includes(challan.id));
}

/**
 * Build the rules-engine input for a persona's vehicle. Outstanding challans are derived
 * from the live challan inbox rather than stored, so paying one recomputes every check.
 */
export function vehicleRuleInput(persona: Persona, state: ResolutionState): VehicleRuleInput {
  const vehicle = persona.vehicle;
  return {
    stateCode: persona.stateCode,
    registrationNumber: vehicle.registrationNumber,
    vehicleClass: vehicle.vehicleClass as VehicleRuleInput["vehicleClass"],
    registrationYear: vehicle.registrationYear,
    validPuc: vehicle.validPuc,
    recordPhoneMatches: vehicle.recordPhoneMatches,
    recordName: vehicle.recordName,
    identityName: vehicle.identityName,
    hypothecationActive: vehicle.hypothecationActive,
    outstandingChallans: openChallansFor(vehicle.registrationNumber, state).length,
    digitalRecord: vehicle.digitalRecord,
    transferToState: vehicle.transferToState,
  };
}

/** Format a registration number the way a number plate reads: KA05 ZZ 0000. */
export function formatPlate(registration: string): string {
  const clean = registration.replace(/\s/g, "").toUpperCase();
  const match = /^([A-Z]{2}\d{2})([A-Z]{1,3})(\d{4})$/.exec(clean);
  return match ? `${match[1]} ${match[2]} ${match[3]}` : clean;
}

export const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** Days from today until an ISO date. Negative once the date has passed. */
export function daysUntil(isoDate: string, asOf = new Date()): number {
  const target = new Date(`${isoDate}T00:00:00.000Z`).getTime();
  const today = new Date(`${asOf.toISOString().slice(0, 10)}T00:00:00.000Z`).getTime();
  return Math.round((target - today) / 86_400_000);
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })
    .format(new Date(`${isoDate}T00:00:00.000Z`));
}
