import Image from "next/image";
import { BatteryCharging, Fuel } from "lucide-react";
import { daysUntil, formatDate, formatPlate, type Persona } from "@/lib/personas";

/** Vehicle-class silhouettes. Illustrative only, never a real make or model photograph. */
const VEHICLE_ART = { electric: "electric", car: "car", motorcycle: "motorcycle" } as const;

function Field({ label, value, tone = "plain" }: { label: string; value: string; tone?: "plain" | "good" | "warn" | "bad" }) {
  const colour = tone === "good" ? "text-green" : tone === "warn" ? "text-amber" : tone === "bad" ? "text-red" : "text-ink";
  return <div>
    <dt className="text-[0.66rem] font-bold uppercase tracking-[.09em] text-ink-3">{label}</dt>
    <dd className={`mt-0.5 text-sm font-semibold ${colour}`}>{value}</dd>
  </div>;
}

function expiry(iso: string | null, label: string): { value: string; tone: "good" | "warn" | "bad" } {
  if (!iso) return { value: label, tone: "good" };
  const days = daysUntil(iso);
  if (days < 0) return { value: `Expired ${formatDate(iso)}`, tone: "bad" };
  if (days <= 60) return { value: `${formatDate(iso)} · ${days} days left`, tone: "warn" };
  return { value: formatDate(iso), tone: "good" };
}

/**
 * The record a citizen actually wants to see when they check a plate: what the vehicle is,
 * and which of its documents are about to lapse. Rendered above any rules verdict.
 */
export function VehicleRecordCard({ persona }: { persona: Persona }) {
  const v = persona.vehicle;
  const electric = v.fuelType === "Electric";
  const insurance = expiry(v.insuranceValidTo, "");
  const puc = v.validPuc ? expiry(v.pucValidTo, "Not required for electric") : { value: v.pucValidTo ? `Expired ${formatDate(v.pucValidTo)}` : "No valid PUC linked", tone: "bad" as const };
  const fitness = expiry(v.fitnessValidTo, "");

  return <section className="overflow-hidden rounded-lg border border-line bg-surface shadow-2">
    <div className="grid gap-4 border-b border-line bg-gradient-to-br from-blue-05 to-blue-10 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
      <div className="min-w-0">
        <p className="eyebrow text-blue-70">Vehicle Record</p>
        <h2 className="mt-1 truncate text-2xl font-bold">{v.makeModel}</h2>
        <p className="mt-1 text-sm text-ink-2">{v.bodyType} · {v.colour} · Registered {formatDate(v.registeredOn)}</p>
        <span
          className="mono mt-3 inline-block rounded border-2 border-ink bg-white px-3 py-1.5 text-lg font-bold tracking-wider text-ink"
          aria-label={`Registration number ${v.registrationNumber}`}
        >{formatPlate(v.registrationNumber)}</span>
      </div>
      {/* Illustrative silhouette for the vehicle class, not a photograph of this make or model. */}
      <Image
        src={`/vehicles/${VEHICLE_ART[v.vehicleClass as keyof typeof VEHICLE_ART] ?? "car"}.webp`}
        alt=""
        aria-hidden="true"
        width={640}
        height={440}
        className="justify-self-end w-48 drop-shadow-[0_8px_16px_rgba(16,32,64,.18)] sm:w-56 lg:w-64"
      />
    </div>
    <dl className="grid gap-x-5 gap-y-4 p-5 sm:grid-cols-3">
      <Field label="Owner on record" value={v.recordName} />
      <Field label="Registering authority" value={`${persona.stateCode} · ${v.registrationNumber.slice(0, 4)}`} />
      <div>
        <dt className="text-[0.66rem] font-bold uppercase tracking-[.09em] text-ink-3">Fuel</dt>
        <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold">
          {electric
            ? <BatteryCharging className="size-4 text-green" strokeWidth={1.75} aria-hidden="true" />
            : <Fuel className="size-4 text-ink-2" strokeWidth={1.75} aria-hidden="true" />}
          {v.fuelType}
        </dd>
      </div>
      <Field label="Insurance" value={insurance.value} tone={insurance.tone} />
      <Field label="PUC" value={puc.value} tone={puc.tone} />
      <Field label="Fitness" value={fitness.value} tone={fitness.tone} />
      <Field label="Finance" value={v.hypothecationActive ? `Hypothecated to ${v.financier}` : "No hypothecation"} tone={v.hypothecationActive ? "warn" : "good"} />
      <Field label="Chassis (last 6)" value={v.chassisTail} />
      <Field label="Engine (last 6)" value={v.engineTail} />
    </dl>
  </section>;
}
