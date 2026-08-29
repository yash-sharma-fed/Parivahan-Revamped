import { serviceRequirements, type ServiceKey } from "@/lib/documents";
import { getRegion } from "@/lib/locale/regions";
import { getStatePack } from "@/lib/rules/packs";
import { services } from "@/lib/services";

/**
 * Saathi's grounded knowledge base.
 *
 * Every answer is composed from the same data the rest of the site runs on: the state rule
 * packs for fees, the service catalogue for durations, and the document requirements for
 * paperwork. Nothing here invents a number. When a language model is configured it is only
 * allowed to rephrase what this file produced, never to replace it.
 */

export type Intent = "cost" | "duration" | "documents" | "definition" | "eligibility" | "office" | "grievance" | "route" | "unknown";

export type Answer = {
  intent: Intent;
  heading: string;
  summary: string;
  points: string[];
  service?: ServiceKey | null;
  href?: string;
  actionLabel?: string;
  sources: { label: string; href: string }[];
};

const GOV_SOURCES = {
  parivahan: { label: "Parivahan Sewa", href: "https://parivahan.gov.in/" },
  sarathi: { label: "Sarathi, license services", href: "https://sarathi.parivahan.gov.in/" },
  vahan: { label: "Vahan, vehicle services", href: "https://vahan.parivahan.gov.in/" },
  morth: { label: "Ministry of Road Transport and Highways", href: "https://morth.gov.in/" },
  echallan: { label: "eChallan", href: "https://echallan.parivahan.gov.in/" },
};

/** Words that point at a service, longest and most specific first. */
const SERVICE_TERMS: { key: ServiceKey | "puc" | "challan" | "golden-hour"; terms: string[] }[] = [
  { key: "learner-licence", terms: ["learner", "learners", "ll", "लर्नर", "सीखने"] },
  { key: "driving-licence", terms: ["driving license", "driving license", "permanent license", "dl test", "driving test", "ड्राइविंग"] },
  { key: "licence-renewal", terms: ["renew", "renewal", "expired license", "नवीनीकरण"] },
  { key: "vehicle-transfer", terms: ["transfer", "sold", "sell", "buyer", "ownership", "बेचा", "खरीदार"] },
  { key: "puc", terms: ["puc", "pollution", "emission", "प्रदूषण"] },
  { key: "challan", terms: ["challan", "fine", "penalty", "camera", "चालान"] },
  { key: "golden-hour", terms: ["accident", "crash", "emergency", "hospital", "दुर्घटना"] },
];

const INTENT_TERMS: { intent: Intent; terms: string[] }[] = [
  { intent: "cost", terms: ["cost", "fee", "fees", "price", "charge", "how much", "kitna", "कितना", "शुल्क", "पैसा"] },
  { intent: "duration", terms: ["how long", "how many days", "time", "duration", "kitna time", "कितने दिन", "समय", "when will"] },
  { intent: "documents", terms: ["document", "documents", "paper", "papers", "proof", "need to bring", "required", "दस्तावेज", "कागज"] },
  { intent: "eligibility", terms: ["eligible", "eligibility", "can i", "am i allowed", "age", "minimum age", "योग्य"] },
  { intent: "definition", terms: ["what is", "what does", "meaning", "explain", "kya hai", "क्या है", "मतलब"] },
  { intent: "office", terms: ["rto", "office", "where", "near me", "nearest", "address", "कहाँ", "दफ्तर"] },
  { intent: "grievance", terms: ["complaint", "complain", "grievance", "wrong", "not working", "stuck", "delayed", "no response", "शिकायत", "गलत"] },
];

const DEFINITIONS: Record<string, { term: string; body: string; source: { label: string; href: string } }> = {
  puc: { term: "PUC", body: "Pollution Under Control certificate. An authorised centre measures your exhaust emissions and issues a certificate. It must be valid to renew registration or transfer ownership, and it needs a physical visit.", source: GOV_SOURCES.parivahan },
  noc: { term: "NOC", body: "No Objection Certificate. Your current state issues it before a vehicle can be re-registered in another state. It is Form 28, and it is the slowest step in an interstate transfer.", source: GOV_SOURCES.vahan },
  hypothecation: { term: "Hypothecation", body: "The bank's charge on a financed vehicle. Until it is removed with Form 35 and the bank's NOC, the registration still names the financier and the vehicle cannot be transferred.", source: GOV_SOURCES.vahan },
  rc: { term: "RC", body: "Registration Certificate. The document proving a vehicle is registered to an owner, held on the Vahan record.", source: GOV_SOURCES.vahan },
  ll: { term: "Learner's license", body: "The first stage license. It is valid 6 months, and you must hold it at least 30 days before applying for a permanent driving license.", source: GOV_SOURCES.sarathi },
  "form 29": { term: "Form 29", body: "The seller's notice of transfer. The seller files it to report that the vehicle has changed hands.", source: GOV_SOURCES.vahan },
  "form 30": { term: "Form 30", body: "The buyer's application for transfer. It must be filed within 14 days in-state, or 45 days for an interstate transfer.", source: GOV_SOURCES.vahan },
  "lok adalat": { term: "Lok Adalat", body: "A settlement forum that sits roughly quarterly. Traffic fines are often reduced there, but the challan stays open until the sitting, so the vehicle remains blocked for transfer.", source: GOV_SOURCES.echallan },
  challan: { term: "Challan", body: "A traffic penalty notice, usually raised by an automated camera. You can pay it, contest it at the virtual court, wait for Lok Adalat, or report a plate misread.", source: GOV_SOURCES.echallan },
  "golden hour": { term: "Golden hour", body: "The first 60 minutes after a road injury, defined in the Motor Vehicles Act. Reaching hospital within it is what the PM-RAHAT cashless cover and the Rah-Veer reward are both built around.", source: GOV_SOURCES.morth },
};

function normalise(value: string) {
  return value.toLocaleLowerCase("en-IN").replace(/\s+/g, " ").trim();
}

function detectIntent(query: string): Intent {
  const text = normalise(query);
  for (const { intent, terms } of INTENT_TERMS) {
    if (terms.some((term) => text.includes(term))) return intent;
  }
  return "route";
}

function detectService(query: string) {
  const text = normalise(query);
  for (const entry of SERVICE_TERMS) {
    if (entry.terms.some((term) => text.includes(term))) return entry.key;
  }
  return null;
}

const SERVICE_HREF: Record<string, string> = {
  "learner-licence": "/licence/learner",
  "driving-licence": "/licence/driving",
  "licence-renewal": "/licence",
  "vehicle-transfer": "/vehicle/transfer",
  puc: "/vehicle/puc",
  challan: "/challans",
  "golden-hour": "/sos",
};

const SERVICE_LABEL: Record<string, string> = {
  "learner-licence": "Learner’s license",
  "driving-licence": "Driving license",
  "licence-renewal": "License renewal",
  "vehicle-transfer": "Ownership transfer",
  puc: "PUC check",
  challan: "Challans",
  "golden-hour": "Golden Hour",
};

/** Fee lines per service, keyed into the state rule pack. */
const FEE_LINES: Record<string, { label: string; key: keyof ReturnType<typeof getStatePack>["fees"] }[]> = {
  "learner-licence": [{ label: "License issue", key: "learnerLicenceIssue" }, { label: "Online test", key: "learnerTest" }],
  "driving-licence": [{ label: "Driving test", key: "drivingTest" }, { label: "License issue", key: "drivingLicenceIssue" }],
  "licence-renewal": [{ label: "License issue", key: "drivingLicenceIssue" }],
  "vehicle-transfer": [{ label: "Transfer, motorcycle", key: "ownershipTransferMotorcycle" }, { label: "Transfer, car", key: "ownershipTransferCar" }],
  puc: [{ label: "Motorcycle", key: "pucMotorcycle" }, { label: "Car", key: "pucCar" }],
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/**
 * Answers a citizen question from local data. `regionCode` makes cost and office answers
 * follow whichever state the citizen has selected.
 */
export function answerQuestion(query: string, regionCode: string): Answer {
  const intent = detectIntent(query);
  const service = detectService(query);
  const region = getRegion(regionCode);
  const pack = getStatePack(region.code);
  const text = normalise(query);

  if (intent === "definition" || (!service && Object.keys(DEFINITIONS).some((term) => text.includes(term)))) {
    const hit = Object.entries(DEFINITIONS).find(([term]) => text.includes(term));
    if (hit) {
      const [, definition] = hit;
      return {
        intent: "definition",
        heading: definition.term,
        summary: definition.body,
        points: [],
        sources: [definition.source],
      };
    }
  }

  if (intent === "cost" && service && FEE_LINES[service]) {
    const lines = FEE_LINES[service]!;
    const total = lines.reduce((sum, line) => sum + (pack.fees[line.key] ?? 0), 0);
    const isRange = service === "vehicle-transfer" || service === "puc";
    return {
      intent: "cost",
      heading: `${SERVICE_LABEL[service]} fees in ${pack.stateName}`,
      summary: isRange
        ? `Charges depend on the vehicle class. ${pack.coverage === "generic" ? `${region.name} is not encoded here, so central guidance is shown.` : `These are ${pack.stateName}'s encoded rates.`}`
        : `${inr.format(total)} in total. ${pack.coverage === "generic" ? `${region.name} is not encoded here, so central guidance is shown.` : `These are ${pack.stateName}'s encoded rates.`}`,
      points: lines.map((line) => `${line.label}: ${inr.format(pack.fees[line.key] ?? 0)}`),
      service: service as ServiceKey,
      href: SERVICE_HREF[service],
      actionLabel: `Open ${SERVICE_LABEL[service]}`,
      sources: [GOV_SOURCES.parivahan],
    };
  }

  if (intent === "duration") {
    const match = services.find((item) => service && item.href === SERVICE_HREF[service]);
    return {
      intent: "duration",
      heading: service ? `How long ${SERVICE_LABEL[service]} takes` : "How long services take",
      summary: match
        ? `Typically ${match.duration}. That is the service commitment, not a queue estimate, and every application here carries a clock you can watch.`
        : "Every service in this prototype publishes a typical duration and a live service clock, so you can see when an office has passed its own commitment.",
      points: match
        ? [`Typical duration: ${match.duration}`, `Delivery mode: ${match.mode === "visit" ? "a physical step is unavoidable" : match.mode === "faceless" ? "an officer reviews without meeting you" : "finishes fully online"}`]
        : services.slice(0, 4).map((item) => `${item.title}: ${item.duration}`),
      service: (service as ServiceKey) ?? null,
      href: service ? SERVICE_HREF[service] : "/services",
      actionLabel: service ? `Open ${SERVICE_LABEL[service]}` : "Browse all services",
      sources: [GOV_SOURCES.parivahan],
    };
  }

  if (intent === "documents") {
    const key = (service && service in serviceRequirements ? service : "learner-licence") as ServiceKey;
    const spec = serviceRequirements[key];
    return {
      intent: "documents",
      heading: `Documents for ${spec.title.toLowerCase()}`,
      summary: "You can check these against your own DigiLocker records before paying anything, which catches a name or address mismatch early.",
      points: spec.requirements.map((requirement) => `${requirement.label}: ${requirement.why}`),
      service: key,
      href: `/documents/check?service=${key}`,
      actionLabel: "Run the readiness check",
      sources: [GOV_SOURCES.sarathi],
    };
  }

  if (intent === "eligibility") {
    const key = (service && service in serviceRequirements ? service : "learner-licence") as ServiceKey;
    const spec = serviceRequirements[key];
    return {
      intent: "eligibility",
      heading: `Who can apply for ${spec.title.toLowerCase()}`,
      summary: spec.minimumAge
        ? `You must be at least ${spec.minimumAge}. A geared motorcycle or car needs 18; a motorcycle without gears up to 50cc is open from 16 with guardian consent.`
        : "Eligibility depends on your existing license and its expiry date rather than on age alone.",
      points: [
        "Eligibility here is decided by rules, never by the assistant.",
        "The readiness check confirms your documents actually support the claim.",
      ],
      service: key,
      href: `/documents/check?service=${key}`,
      actionLabel: "Check my eligibility",
      sources: [GOV_SOURCES.sarathi],
    };
  }

  if (intent === "office") {
    return {
      intent: "office",
      heading: `Transport offices in ${region.name}`,
      summary: `Your registration series is ${region.code}. Which office handles you is decided by the address on your identity record, not by where you are standing right now.`,
      points: [
        "A mismatch between your address proof and identity record changes which office is responsible, so the readiness check flags it.",
        "Registration and license records for this state follow that state's fee pack.",
      ],
      href: "/documents/check",
      actionLabel: "Check which address governs",
      sources: [GOV_SOURCES.parivahan, GOV_SOURCES.morth],
    };
  }

  if (intent === "grievance") {
    return {
      intent: "grievance",
      heading: "Something has gone wrong",
      summary: "Every application here carries a published service clock. Once an office passes its own commitment, the escalation route opens automatically rather than being buried.",
      points: [
        "Open the application thread to see the clock, the last action, and who acts next.",
        "If the clock has passed, draft a grievance straight from that thread.",
        "For an incorrect challan, the four resolution routes include reporting a plate misread.",
      ],
      href: "/account/applications",
      actionLabel: "Open my applications",
      sources: [GOV_SOURCES.parivahan],
    };
  }

  if (service) {
    return {
      intent: "route",
      heading: SERVICE_LABEL[service]!,
      summary: `This is handled under ${SERVICE_LABEL[service]}. You do not need to know whether Sarathi or Vahan owns it.`,
      points: [],
      service: (service in serviceRequirements ? service : null) as ServiceKey | null,
      href: SERVICE_HREF[service],
      actionLabel: `Open ${SERVICE_LABEL[service]}`,
      sources: [GOV_SOURCES.parivahan],
    };
  }

  return {
    intent: "unknown",
    heading: "Tell me a bit more",
    summary: "I can answer what something costs in your state, how long it takes, which documents you need, or what a term like NOC or hypothecation means.",
    points: [
      "Try: what does a learner’s license cost",
      "Try: which documents do I need to transfer my bike",
      "Try: what is hypothecation",
    ],
    href: "/services",
    actionLabel: "Browse all services",
    sources: [GOV_SOURCES.parivahan],
  };
}
