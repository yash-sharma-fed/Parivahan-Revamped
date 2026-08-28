import genericJson from "@/data/rules/v1/generic.json";
import delhiJson from "@/data/rules/v1/delhi.json";
import karnatakaJson from "@/data/rules/v1/karnataka.json";
import maharashtraJson from "@/data/rules/v1/maharashtra.json";
import { StatePackSchema, type CheckId, type StatePack } from "./schema";

const generic = StatePackSchema.parse(genericJson);
const encoded = new Map<string, StatePack>([
  ["DL", StatePackSchema.parse(delhiJson)],
  ["KA", StatePackSchema.parse(karnatakaJson)],
  ["MH", StatePackSchema.parse(maharashtraJson)],
]);

export function getStatePack(stateCode: string): StatePack {
  const requested = stateCode.toUpperCase();
  return encoded.get(requested) ?? {
    ...generic,
    stateCode: requested,
    stateName: requested,
    coverageNote: `${requested} uses the generic central rule pack in this prototype. Confirm state-specific charges before payment.`,
  };
}

export function getCheckDefinition(pack: StatePack, id: CheckId) {
  const base = generic.checks?.[id];
  if (!base) throw new Error(`Missing base definition for ${id}`);
  const override = pack.leadTimeOverrides?.[id];
  return override ? { ...base, leadTimeDays: override } : base;
}

export function resolveFee(pack: StatePack, id: CheckId, vehicleClass?: "motorcycle" | "car" | "electric") {
  const definition = getCheckDefinition(pack, id);
  if (id === "puc_linked") {
    return vehicleClass === "motorcycle" ? pack.fees.pucMotorcycle : pack.fees.pucCar;
  }
  return definition.feeKey ? pack.fees[definition.feeKey] : (definition.fee ?? 0);
}

export function inferRto(registrationNumber: string, pack: StatePack): string | null {
  const prefix = registrationNumber.replace(/\s/g, "").slice(0, 4).toUpperCase();
  return pack.rtoPrefixes[prefix] ?? null;
}
