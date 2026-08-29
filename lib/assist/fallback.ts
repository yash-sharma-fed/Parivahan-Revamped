import { z } from "zod";

export const ServiceSlugSchema = z.enum(["learner-licence", "driving-licence", "vehicle-transfer", "vehicle-lookup", "puc", "challan", "golden-hour", "account", "services"]);
export const AssistResultSchema = z.object({ heading: z.string(), summary: z.string(), steps: z.array(z.string()).max(5), service: ServiceSlugSchema, href: z.string().startsWith("/"), actionLabel: z.string(), source: z.enum(["fallback", "model"]) });
export type AssistResult = z.infer<typeof AssistResultSchema>;

const routes: Array<{ terms: string[]; result: Omit<AssistResult, "source"> }> = [
  { terms: ["learner", "learning", "लर्नर", "सीखने"], result: { heading: "Apply for a Learner’s License", summary: "For 1 vehicle class, the central fee is ₹150 plus a ₹50 test fee. You can take the 10-question test after identity and document checks.", steps: ["Confirm eligibility and your RTO", "Complete identity and personal details", "Pay ₹200 and book the test"], service: "learner-licence", href: "/licence/learner", actionLabel: "Open Learner’s License" } },
  { terms: ["driving license", "permanent license", "driving test", "ड्राइविंग"], result: { heading: "Apply for a Driving License", summary: "Your learner’s license must be at least 30 days old. Without a recognised driving school certificate, you must book a test visit.", steps: ["Run the pre-flight checks", "Confirm vehicle class", "Book a real test slot"], service: "driving-licence", href: "/licence/driving", actionLabel: "Open Driving License" } },
  { terms: ["sold", "sell", "buyer", "transfer", "बेचा", "खरीदार"], result: { heading: "Transfer Vehicle Ownership", summary: "Check challans, finance, PUC, and digital records before money changes hands. Interstate transfers need Form 28 NOC first.", steps: ["Run the pre-purchase check", "Collect buyer consent", "Sign Forms 29 and 30", "Save the dated handover receipt"], service: "vehicle-transfer", href: "/vehicle/transfer", actionLabel: "Start Transfer Check" } },
  { terms: ["puc", "pollution", "emission", "प्रदूषण"], result: { heading: "Find a PUC Centre", summary: "A PUC test needs a visit to an authorised centre. A successful result normally links to your vehicle record the same day.", steps: ["Confirm the vehicle number", "Choose a designated centre", "Book the next available visit"], service: "puc", href: "/vehicle/puc", actionLabel: "Find PUC Centres" } },
  { terms: ["challan", "fine", "camera", "चालान"], result: { heading: "Review a Challan", summary: "Check the evidence before choosing to pay, contest online, wait for Lok Adalat, or report a plate misread.", steps: ["Open the evidence", "Compare the vehicle and location", "Choose the resolution by consequence"], service: "challan", href: "/challans", actionLabel: "Review Challans" } },
  { terms: ["accident", "crash", "emergency", "hospital", "दुर्घटना"], result: { heading: "Open Golden Hour", summary: "Call 112 and reach a designated hospital quickly. PM-RAHAT covers eligible road accident treatment up to ₹1.5 lakh for up to 7 days.", steps: ["Start the cancellable emergency card", "Call 112", "Use the designated-hospital guidance"], service: "golden-hour", href: "/sos", actionLabel: "Open Golden Hour" } },
  { terms: ["vehicle", "registration", "rc", "गाड़ी"], result: { heading: "Check a Vehicle", summary: "A public check can show registration, insurance, PUC, and finance status without asking you to choose Vahan first.", steps: ["Enter the registration number", "Confirm the inferred RTO", "Review the linked records"], service: "vehicle-lookup", href: "/vehicle/lookup", actionLabel: "Check a Vehicle" } },
];

export function fallbackAssist(query: string): AssistResult {
  const normalised = query.trim().toLocaleLowerCase("en-IN");
  const match = routes.find((route) => route.terms.some((term) => normalised.includes(term)));
  if (match) return { ...match.result, source: "fallback" };
  return { heading: "Choose the Situation That Fits", summary: "Browse services by what you need to do. You do not need to know whether Sarathi or Vahan owns the process.", steps: ["Open all services", "Filter by online or visit", "Check the fee and typical duration"], service: "services", href: "/services", actionLabel: "Browse All Services", source: "fallback" };
}
