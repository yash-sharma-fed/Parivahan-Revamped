import type { LucideIcon } from "lucide-react";
import {
  Ambulance, BadgeIndianRupee, Ban, Bike, Building2, Car, CarFront, CircleUserRound, ClipboardList,
  Contact, Cpu, FileCheck2, FileSearch, FileSignature, FileStack, FileText, Fingerprint, Gauge,
  Globe2, GraduationCap, HeartPulse, IdCard, Landmark, MapPinned, MessagesSquare, Receipt,
  ReceiptText, RefreshCw, Recycle, Route, ScrollText, ShieldCheck, Sparkles, Stethoscope, Truck,
  UserCog, Wallet, Wrench,
} from "lucide-react";

export type DeliveryMode = "contactless" | "faceless" | "visit";
export type ServiceGroup = "licence" | "vehicle" | "compliance" | "support";

/**
 * `live` services have a working journey in this prototype. `listed` ones are documented
 * with their real fee, mode, and paperwork but stop at the explanation, because claiming a
 * flow that does not exist is worse than saying plainly what is and is not built.
 */
export type ServiceStatus = "live" | "listed";

/** `new` marks a service this redesign introduces that the live portal has no equivalent for. */
export type ServiceOrigin = "existing" | "new";

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  /** Where the working journey lives. Absent for listed services. */
  href?: string;
  mode: DeliveryMode;
  fee: string;
  duration: string;
  group: ServiceGroup;
  icon: LucideIcon;
  status: ServiceStatus;
  origin: ServiceOrigin;
  /** Statutory forms a citizen will meet, where they apply. */
  forms?: string[];
  /** What the service actually involves, in the order it happens. */
  steps?: string[];
  /** The honest catch most people discover too late. */
  gotcha?: string;
};

export const groupLabel: Record<ServiceGroup, string> = {
  licence: "Licence and driver",
  vehicle: "Vehicle and registration",
  compliance: "Compliance and enforcement",
  support: "Help, status, and safety",
};

export const groupBlurb: Record<ServiceGroup, string> = {
  licence: "Everything tied to a person’s right to drive. Runs on Sarathi in the live system.",
  vehicle: "Everything tied to a vehicle’s record. Runs on Vahan in the live system.",
  compliance: "Emissions, penalties, and tax. Where the two systems meet enforcement.",
  support: "Getting unstuck, checking progress, and help when something goes wrong.",
};

export const modeLabel: Record<DeliveryMode, string> = { contactless: "Contactless", faceless: "Faceless", visit: "Needs a visit" };

export const services: readonly ServiceItem[] = [
  // ---------------------------------------------------------------- Licence
  {
    id: "learner-licence", title: "Apply for a Learner’s Licence",
    description: "Complete identity checks, pay the state fee, take the 10-question test online, and receive the digital licence after passing.",
    href: "/licence/learner", mode: "contactless", fee: "₹200", duration: "30 to 45 min",
    group: "licence", icon: GraduationCap, status: "live", origin: "existing",
    forms: ["Form 1", "Form 2"],
    steps: ["Confirm eligibility and RTO", "Electronic identity check", "Personal and address details", "Choose vehicle classes", "Upload documents", "Pay and take the test"],
    gotcha: "The licence is valid 6 months, and you must hold it 30 days before applying for a permanent licence.",
  },
  {
    id: "driving-licence", title: "Apply for a Driving Licence",
    description: "Book and take the driving test once your learner’s licence is at least 30 days old.",
    href: "/licence/driving", mode: "visit", fee: "₹500", duration: "7 to 21 days",
    group: "licence", icon: CircleUserRound, status: "live", origin: "existing",
    forms: ["Form 4", "Form 1A if over 40"],
    steps: ["Pre-flight eligibility checks", "Confirm vehicle class", "Book a test slot", "Attend the test"],
    gotcha: "A certificate from a recognised driving school can remove the test visit entirely.",
  },
  {
    id: "licence-renewal", title: "Renew a Driving Licence",
    description: "Apply up to 1 year before expiry, or within the grace period after it.",
    href: "/licence", mode: "faceless", fee: "₹200", duration: "5 to 10 days",
    group: "licence", icon: RefreshCw, status: "listed", origin: "existing",
    forms: ["Form 9", "Form 1A if over 40"],
    gotcha: "Renewing more than 5 years after expiry usually means retaking the driving test.",
  },
  {
    id: "duplicate-licence", title: "Duplicate Driving Licence",
    description: "Replace a licence that has been lost, stolen, or damaged beyond reading.",
    mode: "faceless", fee: "₹200", duration: "5 to 10 days",
    group: "licence", icon: IdCard, status: "listed", origin: "existing",
    forms: ["Form LLD"],
    gotcha: "A police report is normally required when the licence was stolen rather than misplaced.",
  },
  {
    id: "licence-address", title: "Change Address on a Licence",
    description: "Update the address held against your driving licence after moving.",
    mode: "faceless", fee: "₹200", duration: "7 to 15 days",
    group: "licence", icon: MapPinned, status: "listed", origin: "existing",
    forms: ["Form 33"],
    gotcha: "Moving to another state transfers your licence record, which takes longer than a same-state change.",
  },
  {
    id: "add-vehicle-class", title: "Add a Vehicle Class",
    description: "Add another class, such as a car to an existing motorcycle licence, without reapplying from scratch.",
    mode: "visit", fee: "₹500", duration: "7 to 21 days",
    group: "licence", icon: FileStack, status: "listed", origin: "existing",
    forms: ["Form 8"],
    gotcha: "You need a fresh learner’s licence for the new class before the test can be booked.",
  },
  {
    id: "international-permit", title: "International Driving Permit",
    description: "A permit recognised abroad, issued against a valid Indian driving licence.",
    mode: "visit", fee: "₹1,000", duration: "3 to 7 days",
    group: "licence", icon: Globe2, status: "listed", origin: "existing",
    forms: ["Form 4A", "Form 1A"],
    gotcha: "Valid for 1 year only, and it must be issued by the RTO that holds your licence.",
  },
  {
    id: "licence-extract", title: "Driving Licence Extract",
    description: "An official abstract of your licence record, often asked for by employers and insurers.",
    mode: "contactless", fee: "₹200", duration: "1 to 3 days",
    group: "licence", icon: ScrollText, status: "listed", origin: "existing",
  },
  {
    id: "conductor-licence", title: "Conductor’s Licence",
    description: "The licence required to work as a conductor on a public service vehicle.",
    mode: "visit", fee: "₹200", duration: "10 to 20 days",
    group: "licence", icon: Contact, status: "listed", origin: "existing",
    forms: ["Form 2 (conductor)", "Medical certificate"],
  },
  {
    id: "driving-school", title: "Driving School Licence",
    description: "Licensing and renewal for an establishment that trains drivers.",
    mode: "visit", fee: "From ₹10,000", duration: "30 to 60 days",
    group: "licence", icon: Building2, status: "listed", origin: "existing",
    forms: ["Form 21", "Form 22"],
    gotcha: "Requires an inspected site with a prescribed test track and classroom.",
  },
  {
    id: "learner-test", title: "Online Learner’s Test",
    description: "The 10-question road-rules test, taken from home in supported states.",
    href: "/licence/learner/test", mode: "contactless", fee: "Included", duration: "10 min",
    group: "licence", icon: ClipboardList, status: "live", origin: "existing",
    gotcha: "Passing needs 6 of 10. Two retries are allowed before the fee is charged again.",
  },
  {
    id: "find-doctor", title: "Find a Certifying Doctor",
    description: "Locate a registered practitioner who can issue the Form 1A medical certificate.",
    mode: "visit", fee: "Doctor’s charge", duration: "Same day",
    group: "licence", icon: Stethoscope, status: "listed", origin: "existing",
    forms: ["Form 1A"],
  },

  // ---------------------------------------------------------------- Vehicle
  {
    id: "vehicle-lookup", title: "Check a Vehicle",
    description: "See registration, insurance, PUC, finance, and blockers for any vehicle, without signing in.",
    href: "/vehicle/lookup", mode: "contactless", fee: "Free", duration: "Under 1 min",
    group: "vehicle", icon: Car, status: "live", origin: "existing",
    gotcha: "Run this before money changes hands on a used vehicle.",
  },
  {
    id: "vehicle-transfer", title: "Transfer Vehicle Ownership",
    description: "Run the pre-purchase checks, then complete the two-party handover record.",
    href: "/vehicle/transfer", mode: "faceless", fee: "From ₹150", duration: "7 to 30 days",
    group: "vehicle", icon: FileCheck2, status: "live", origin: "existing",
    forms: ["Form 29", "Form 30"],
    gotcha: "The seller stays liable for challans until the buyer’s Form 30 is accepted.",
  },
  {
    id: "new-registration", title: "New Vehicle Registration",
    description: "Permanent registration of a newly purchased vehicle against your name.",
    mode: "faceless", fee: "Varies by class", duration: "7 to 30 days",
    group: "vehicle", icon: CarFront, status: "listed", origin: "existing",
    forms: ["Form 20", "Form 21", "Form 22"],
    gotcha: "Dealers usually file this, but the registration is yours and you should verify it on Vahan.",
  },
  {
    id: "temporary-registration", title: "Temporary Registration",
    description: "A short-lived registration allowing a new vehicle on the road before permanent registration.",
    mode: "faceless", fee: "Varies by class", duration: "1 to 3 days",
    group: "vehicle", icon: Route, status: "listed", origin: "existing",
    forms: ["Form 20"],
    gotcha: "Valid for one month. Driving on an expired temporary number is an offence.",
  },
  {
    id: "rc-renewal", title: "Renewal of Registration",
    description: "Renew a registration certificate reaching the end of its 15-year term.",
    mode: "visit", fee: "₹600 upward", duration: "7 to 21 days",
    group: "vehicle", icon: RefreshCw, status: "listed", origin: "existing",
    forms: ["Form 25"],
    gotcha: "A valid PUC and a fitness inspection are both required first.",
  },
  {
    id: "duplicate-rc", title: "Duplicate Registration Certificate",
    description: "Replace an RC that has been lost, stolen, or damaged.",
    mode: "faceless", fee: "₹300 upward", duration: "7 to 15 days",
    group: "vehicle", icon: FileText, status: "listed", origin: "existing",
    forms: ["Form 26"],
    gotcha: "If the vehicle is financed, the financier’s NOC is needed before a duplicate issues.",
  },
  {
    id: "vehicle-address", title: "Change Address on a Vehicle Record",
    description: "Update the address held against the registration certificate.",
    mode: "faceless", fee: "₹300 upward", duration: "7 to 15 days",
    group: "vehicle", icon: MapPinned, status: "listed", origin: "existing",
    forms: ["Form 33"],
  },
  {
    id: "hypothecation-add", title: "Add Hypothecation",
    description: "Record a financier’s charge on the vehicle after taking a loan against it.",
    mode: "faceless", fee: "₹100 upward", duration: "7 to 15 days",
    group: "vehicle", icon: Landmark, status: "listed", origin: "existing",
    forms: ["Form 34"],
  },
  {
    id: "hypothecation-end", title: "Terminate Hypothecation",
    description: "Remove the financier from the record once the loan is closed.",
    mode: "faceless", fee: "₹100 upward", duration: "7 to 15 days",
    group: "vehicle", icon: FileSignature, status: "listed", origin: "existing",
    forms: ["Form 35"],
    gotcha: "Until this is done the vehicle cannot be transferred, no matter that the loan is paid.",
  },
  {
    id: "noc", title: "No Objection Certificate",
    description: "The clearance your current state issues before a vehicle can move to another state.",
    mode: "faceless", fee: "Free to ₹100", duration: "15 to 30 days",
    group: "vehicle", icon: ShieldCheck, status: "listed", origin: "existing",
    forms: ["Form 28"],
    gotcha: "This is usually the slowest step in an interstate transfer. Start it first.",
  },
  {
    id: "fitness", title: "Fitness Certificate",
    description: "The roadworthiness inspection required for commercial and older vehicles.",
    mode: "visit", fee: "₹400 upward", duration: "1 to 7 days",
    group: "vehicle", icon: Wrench, status: "listed", origin: "existing",
    forms: ["Form 38"],
    gotcha: "Commercial vehicles need this renewed far more often than private ones.",
  },
  {
    id: "permit", title: "Vehicle Permit",
    description: "State, national, and contract carriage permits for commercial operation.",
    mode: "faceless", fee: "Varies by permit", duration: "15 to 45 days",
    group: "vehicle", icon: Truck, status: "listed", origin: "existing",
    forms: ["Form 45", "Form 46"],
  },
  {
    id: "tourist-permit", title: "All India Tourist Permit",
    description: "A single national permit allowing tourist vehicles to operate across states.",
    mode: "faceless", fee: "Quarterly rate", duration: "7 to 21 days",
    group: "vehicle", icon: Globe2, status: "listed", origin: "existing",
  },
  {
    id: "fancy-number", title: "Fancy Number Booking",
    description: "Bid for a preferred registration number before it is allotted.",
    mode: "contactless", fee: "Reserve price upward", duration: "Auction cycle",
    group: "vehicle", icon: Sparkles, status: "listed", origin: "existing",
    gotcha: "Numbers go to auction. Losing the bid means the reserve amount is refunded.",
  },
  {
    id: "conversion", title: "Conversion of Vehicle",
    description: "Record a change of vehicle type or fuel, such as fitting a CNG kit.",
    mode: "visit", fee: "Varies", duration: "15 to 30 days",
    group: "vehicle", icon: Cpu, status: "listed", origin: "existing",
    gotcha: "An unrecorded fuel conversion can void insurance.",
  },
  {
    id: "rc-cancellation", title: "RC Cancellation",
    description: "Cancel a registration, usually after the vehicle is permanently removed from use.",
    mode: "faceless", fee: "Nominal", duration: "15 to 30 days",
    group: "vehicle", icon: Ban, status: "listed", origin: "existing",
  },
  {
    id: "scrapping", title: "Vehicle Scrapping",
    description: "Deregister a vehicle through a registered facility and claim the certificate of deposit.",
    mode: "visit", fee: "Free", duration: "15 to 45 days",
    group: "vehicle", icon: Recycle, status: "listed", origin: "existing",
    gotcha: "The certificate of deposit can earn a tax concession on your next vehicle.",
  },
  {
    id: "reassignment", title: "Reassignment of Registration Mark",
    description: "Assign a new registration number after a vehicle moves permanently to another state.",
    mode: "faceless", fee: "Varies by state", duration: "15 to 45 days",
    group: "vehicle", icon: FileStack, status: "listed", origin: "existing",
    gotcha: "Needs the Form 28 NOC from the original state first.",
  },
  {
    id: "vehicle-documents", title: "Vehicle Documents",
    description: "Keep the RC, PUC, insurance, and issued licences together after DigiLocker consent.",
    href: "/account", mode: "contactless", fee: "Free", duration: "2 to 5 min",
    group: "vehicle", icon: Bike, status: "live", origin: "existing",
  },

  // ------------------------------------------------------------- Compliance
  {
    id: "puc", title: "Book a PUC Check",
    description: "Find a designated emission testing centre and reserve a visit.",
    href: "/vehicle/puc", mode: "visit", fee: "From ₹60", duration: "20 to 40 min",
    group: "compliance", icon: Gauge, status: "live", origin: "existing",
    gotcha: "Without a valid PUC, registration renewal and ownership transfer both stall.",
  },
  {
    id: "challans", title: "Review and Resolve Challans",
    description: "Check camera evidence, then choose between paying, contesting, Lok Adalat, or reporting a plate misread.",
    href: "/challans", mode: "contactless", fee: "Fine amount", duration: "5 to 10 min",
    group: "compliance", icon: ReceiptText, status: "live", origin: "existing",
    gotcha: "An open challan blocks ownership transfer, even if you intend to contest it.",
  },
  {
    id: "road-tax", title: "Road Tax and Fees",
    description: "Pay motor vehicle tax and other statutory charges due on a vehicle.",
    mode: "contactless", fee: "As assessed", duration: "Same day",
    group: "compliance", icon: Wallet, status: "listed", origin: "existing",
  },
  {
    id: "checkpost-tax", title: "Checkpost Tax",
    description: "Pay border and entry tax for a commercial vehicle before crossing into another state.",
    mode: "contactless", fee: "As assessed", duration: "Same day",
    group: "compliance", icon: Landmark, status: "listed", origin: "existing",
  },
  {
    id: "vehicle-recall", title: "Vehicle Recall Notices",
    description: "Check whether your vehicle is subject to a manufacturer safety recall.",
    mode: "contactless", fee: "Free", duration: "Under 1 min",
    group: "compliance", icon: Wrench, status: "listed", origin: "existing",
  },

  // ---------------------------------------------------------------- Support
  {
    id: "readiness-check", title: "Document Readiness Check",
    description: "Read your documents from DigiLocker and run the same cross-checks the counter runs, before you pay anything.",
    href: "/documents/check", mode: "contactless", fee: "Free", duration: "Under 1 min",
    group: "support", icon: FileSearch, status: "live", origin: "new",
    gotcha: "Catches a name or address mismatch that would otherwise cost you a second visit.",
  },
  {
    id: "golden-hour", title: "Golden Hour Emergency Card",
    description: "Vehicle, insurer, blood group, emergency contact, PM-RAHAT and Rah-Veer guidance, cached offline.",
    href: "/sos", mode: "contactless", fee: "Free", duration: "Immediate",
    group: "support", icon: HeartPulse, status: "live", origin: "new",
    gotcha: "Works with no signal, because that is when it is needed.",
  },
  {
    id: "saathi", title: "Ask Saathi",
    description: "Ask what something costs in your state, how long it takes, or what a term means, in your own words or out loud.",
    href: "/assist", mode: "contactless", fee: "Free", duration: "Under 2 min",
    group: "support", icon: MessagesSquare, status: "live", origin: "new",
  },
  {
    id: "applications", title: "Track an Application",
    description: "See the current state, the service clock, who acts next, and the escalation point in one thread.",
    href: "/account/applications", mode: "faceless", fee: "Free", duration: "Live status",
    group: "support", icon: ShieldCheck, status: "live", origin: "existing",
  },
  {
    id: "pending-application", title: "Resume a Pending Application",
    description: "Pick up a part-filled application exactly where you left it, even after the tab was closed.",
    href: "/licence/learner/apply", mode: "contactless", fee: "Free", duration: "Immediate",
    group: "support", icon: RefreshCw, status: "live", origin: "new",
    gotcha: "Nothing here depends on a session staying alive.",
  },
  {
    id: "grievance", title: "File a Grievance",
    description: "Raise a complaint when an office passes its own published service commitment.",
    href: "/account/applications", mode: "faceless", fee: "Free", duration: "15 to 30 days",
    group: "support", icon: FileSignature, status: "listed", origin: "existing",
    gotcha: "The clock on your application thread tells you when escalation is justified.",
  },
  {
    id: "payment-status", title: "Check Payment Status",
    description: "Confirm whether a payment reached the department, and recover a stuck transaction.",
    mode: "contactless", fee: "Free", duration: "Under 1 min",
    group: "support", icon: Receipt, status: "listed", origin: "existing",
    gotcha: "A payment that debited but did not book usually settles within a few hours.",
  },
  {
    id: "fees-charges", title: "Fees and User Charges",
    description: "Compare central and state charges for any service before starting it.",
    href: "/services", mode: "contactless", fee: "Free", duration: "Under 1 min",
    group: "support", icon: BadgeIndianRupee, status: "live", origin: "existing",
  },
  {
    id: "forms", title: "Downloadable Forms",
    description: "The statutory forms behind each service, from Form 1 to Form 46.",
    mode: "contactless", fee: "Free", duration: "Immediate",
    group: "support", icon: FileText, status: "listed", origin: "existing",
  },
  {
    id: "mobile-update", title: "Update Your Mobile Number",
    description: "Change the number held on your record, including when you no longer have the old one.",
    href: "/login", mode: "contactless", fee: "Free", duration: "Under 5 min",
    group: "support", icon: UserCog, status: "live", origin: "new",
    gotcha: "Two documents you keep at home can recover the account when both phone and email are gone.",
  },
  {
    id: "aadhaar-kyc", title: "Electronic Identity Check",
    description: "Consent-based identity verification that removes the officer visit where the law allows it.",
    mode: "contactless", fee: "Free", duration: "Under 2 min",
    group: "support", icon: Fingerprint, status: "listed", origin: "existing",
  },
  {
    id: "highway-help", title: "Highway Emergency Help",
    description: "The national helpline for a breakdown, crash, or medical emergency on a highway.",
    href: "/sos", mode: "contactless", fee: "Free", duration: "Immediate",
    group: "support", icon: Ambulance, status: "live", origin: "existing",
    gotcha: "Dial 1033 on a national highway, or 112 anywhere in India.",
  },
];

export function getService(id: string): ServiceItem | undefined {
  return services.find((service) => service.id === id);
}

export const liveCount = services.filter((service) => service.status === "live").length;
export const newCount = services.filter((service) => service.origin === "new").length;
