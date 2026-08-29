import documents from "@/data/documents.json";
import { daysUntil, getPersona, type Persona } from "@/lib/personas";

export type DocumentKind = "identity" | "address" | "photo" | "signature" | "medical";

export type CitizenDocument = {
  id: string;
  kind: string;
  title: string;
  issuer: string;
  holderName: string;
  dateOfBirth: string | null;
  address: string | null;
  reference: string;
  validTo: string | null;
};

export type Requirement = {
  kind: DocumentKind;
  label: string;
  why: string;
  /** Only demanded when the predicate says so, e.g. a medical certificate over 40. */
  appliesWhen?: (persona: Persona) => boolean;
};

export type ServiceKey = "learner-licence" | "driving-licence" | "licence-renewal" | "vehicle-transfer";

export const serviceRequirements: Record<ServiceKey, { title: string; href: string; minimumAge?: number; requirements: Requirement[] }> = {
  "learner-licence": {
    title: "Learner’s license",
    href: "/licence/learner",
    minimumAge: 18,
    requirements: [
      { kind: "identity", label: "Proof of identity", why: "Confirms who is applying and seeds the electronic identity match." },
      { kind: "address", label: "Proof of address", why: "Decides which RTO holds the application." },
      { kind: "photo", label: "Passport photograph", why: "Printed on the license itself." },
      { kind: "signature", label: "Signature specimen", why: "Printed on the license itself." },
    ],
  },
  "driving-licence": {
    title: "Driving license",
    href: "/licence/driving",
    minimumAge: 18,
    requirements: [
      { kind: "identity", label: "Proof of identity", why: "Must match the learner’s license record exactly." },
      { kind: "address", label: "Proof of address", why: "Decides which RTO conducts the test." },
      { kind: "photo", label: "Passport photograph", why: "Printed on the license itself." },
      { kind: "signature", label: "Signature specimen", why: "Printed on the license itself." },
      { kind: "medical", label: "Medical certificate, Form 1A", why: "Required for applicants aged 40 and above, and for all transport categories.", appliesWhen: (persona) => ageOf(persona) >= 40 },
    ],
  },
  "licence-renewal": {
    title: "License renewal",
    href: "/licence",
    requirements: [
      { kind: "identity", label: "Proof of identity", why: "Confirms the holder against the existing license." },
      { kind: "address", label: "Proof of address", why: "Updates the record if you have moved." },
      { kind: "photo", label: "Passport photograph", why: "Reprinted on the renewed license." },
      { kind: "medical", label: "Medical certificate, Form 1A", why: "Required at renewal for applicants aged 40 and above.", appliesWhen: (persona) => ageOf(persona) >= 40 },
    ],
  },
  "vehicle-transfer": {
    title: "Ownership transfer",
    href: "/vehicle/transfer",
    requirements: [
      { kind: "identity", label: "Proof of identity", why: "Both parties are recorded on Forms 29 and 30." },
      { kind: "address", label: "Proof of address", why: "The buyer’s address decides the receiving RTO." },
      { kind: "signature", label: "Signature specimen", why: "Both parties sign the transfer forms." },
    ],
  },
};

export function documentsFor(personaId: string): readonly CitizenDocument[] {
  return (documents as Record<string, CitizenDocument[]>)[personaId] ?? [];
}

/** Age in whole years, from the first document that carries a date of birth. */
export function ageOf(persona: Persona, asOf = new Date()): number {
  const dob = documentsFor(persona.id).find((document) => document.dateOfBirth)?.dateOfBirth;
  if (!dob) return 0;
  const born = new Date(`${dob}T00:00:00.000Z`);
  let years = asOf.getUTCFullYear() - born.getUTCFullYear();
  const monthDelta = asOf.getUTCMonth() - born.getUTCMonth();
  if (monthDelta < 0 || (monthDelta === 0 && asOf.getUTCDate() < born.getUTCDate())) years -= 1;
  return years;
}

/** Comparison that ignores case, spacing, and punctuation but not spelling. */
function normalise(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase("en-IN").replace(/[^a-z0-9ऀ-ॿ]+/g, " ").trim();
}

export type FindingStatus = "pass" | "warn" | "fail";
export type Finding = {
  id: string;
  status: FindingStatus;
  label: string;
  detail: string;
  /** What the citizen should do about it, when something is wrong. */
  fix?: string;
  evidence?: { document: string; value: string }[];
};

export type ReadinessReport = {
  service: ServiceKey;
  title: string;
  href: string;
  findings: Finding[];
  missing: Requirement[];
  passCount: number;
  blockers: number;
  warnings: number;
  verdict: "ready" | "fix-first" | "not-ready";
};

/**
 * Runs the checks a counter officer runs before accepting an application: is every required
 * document present, does the name agree across all of them, does the date of birth agree,
 * does the address proof match the identity record, is anything expired, and does the
 * applicant meet the age rule.
 *
 * This is a pre-flight, not an approval. The officer's own verification still decides.
 */
export function checkReadiness(personaId: string, service: ServiceKey, asOf = new Date()): ReadinessReport {
  const persona = getPersona(personaId);
  const held = documentsFor(personaId);
  const spec = serviceRequirements[service];
  const required = spec.requirements.filter((requirement) => !requirement.appliesWhen || requirement.appliesWhen(persona));

  const findings: Finding[] = [];
  const missing: Requirement[] = [];

  for (const requirement of required) {
    const match = held.find((document) => document.kind === requirement.kind);
    if (match) {
      findings.push({
        id: `present-${requirement.kind}`,
        status: "pass",
        label: requirement.label,
        detail: `${match.title} from ${match.issuer} is available.`,
      });
    } else {
      missing.push(requirement);
      findings.push({
        id: `present-${requirement.kind}`,
        status: "fail",
        label: requirement.label,
        detail: `No ${requirement.label.toLowerCase()} is linked to this account.`,
        fix: requirement.why,
      });
    }
  }

  // Name agreement. A single character difference is the most common counter rejection.
  const named = held.filter((document) => document.holderName);
  const distinctNames = [...new Set(named.map((document) => normalise(document.holderName)))];
  findings.push(distinctNames.length <= 1
    ? { id: "name-match", status: "pass", label: "Name agrees across documents", detail: `All ${named.length} documents read ${named[0]?.holderName}.` }
    : {
        id: "name-match",
        status: "fail",
        label: "Name does not agree across documents",
        detail: `${distinctNames.length} different spellings are present. Electronic verification fails on a single character.`,
        fix: "Correct the spelling on the mismatched document, or carry a gazetted name-change affidavit to the visit.",
        evidence: named.map((document) => ({ document: document.title, value: document.holderName })),
      });

  // Date of birth agreement.
  const dated = held.filter((document) => document.dateOfBirth);
  const distinctDates = [...new Set(dated.map((document) => document.dateOfBirth))];
  if (dated.length > 1) {
    findings.push(distinctDates.length === 1
      ? { id: "dob-match", status: "pass", label: "Date of birth agrees", detail: `All dated documents read ${distinctDates[0]}.` }
      : {
          id: "dob-match",
          status: "fail",
          label: "Date of birth does not agree",
          detail: "Documents carry different dates of birth.",
          fix: "The RTO will use the identity record. Correct the others before applying.",
          evidence: dated.map((document) => ({ document: document.title, value: document.dateOfBirth! })),
        });
  }

  // Address proof against the identity record.
  const identity = held.find((document) => document.kind === "identity" && document.address);
  const addressProof = held.find((document) => document.kind === "address" && document.address);
  if (identity && addressProof) {
    const same = normalise(identity.address!) === normalise(addressProof.address!);
    findings.push(same
      ? { id: "address-match", status: "pass", label: "Address proof matches identity record", detail: "The RTO will be the one covering this address." }
      : {
          id: "address-match",
          status: "warn",
          label: "Address proof differs from the identity record",
          detail: "This is normal after moving, but the RTO decides which address governs, and it changes which office handles you.",
          fix: "Update the address on the identity record first, or apply at the office covering the identity address.",
          evidence: [
            { document: identity.title, value: identity.address! },
            { document: addressProof.title, value: addressProof.address! },
          ],
        });
  }

  // Expiry.
  for (const document of held) {
    if (!document.validTo) continue;
    const days = daysUntil(document.validTo, asOf);
    if (days < 0) {
      findings.push({
        id: `expiry-${document.id}`,
        status: "fail",
        label: `${document.title} has expired`,
        detail: `It lapsed on ${document.validTo}. An expired document is refused at the counter.`,
        fix: "Obtain a current copy before the visit.",
      });
    } else if (days <= 45) {
      findings.push({
        id: `expiry-${document.id}`,
        status: "warn",
        label: `${document.title} expires soon`,
        detail: `Valid for ${days} more days. It must still be valid on the day of the visit.`,
      });
    }
  }

  // Age rule.
  if (spec.minimumAge) {
    const age = ageOf(persona, asOf);
    findings.push(age >= spec.minimumAge
      ? { id: "age", status: "pass", label: `Meets the minimum age of ${spec.minimumAge}`, detail: `Recorded age is ${age}.` }
      : { id: "age", status: "fail", label: `Below the minimum age of ${spec.minimumAge}`, detail: `Recorded age is ${age}.`, fix: "A guardian-consented category may still be open." });
  }

  const blockers = findings.filter((finding) => finding.status === "fail").length;
  const warnings = findings.filter((finding) => finding.status === "warn").length;

  return {
    service,
    title: spec.title,
    href: spec.href,
    findings,
    missing,
    passCount: findings.filter((finding) => finding.status === "pass").length,
    blockers,
    warnings,
    verdict: blockers > 0 ? "not-ready" : warnings > 0 ? "fix-first" : "ready",
  };
}
