import type { LucideIcon } from "lucide-react";
import { BadgeIndianRupee, Bike, Car, CircleUserRound, FileCheck2, FileSearch, Gauge, GraduationCap, HeartPulse, ReceiptText, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";

export type DeliveryMode = "contactless" | "faceless" | "visit";
export type ServiceItem = { title: string; description: string; href: string; mode: DeliveryMode; fee: string; duration: string; group: "licence" | "vehicle" | "challan" | "support"; icon: LucideIcon };

export const services: ServiceItem[] = [
  { title: "Apply for a Learner’s Licence", description: "Complete identity checks, pay ₹200 for 1 vehicle class, book the online test, and receive the digital licence after passing.", href: "/licence/learner", mode: "contactless", fee: "₹200", duration: "30 to 45 min", group: "licence", icon: GraduationCap },
  { title: "Check Documents Before You Apply", description: "Read your documents from DigiLocker and run the same cross-checks the counter runs, before you pay any fee.", href: "/documents/check", mode: "contactless", fee: "Free", duration: "Under 1 min", group: "support", icon: FileSearch },
  { title: "Apply for a Driving Licence", description: "Your learner’s licence must be at least 30 days old. A driving school certificate can remove the test visit.", href: "/licence/driving", mode: "visit", fee: "₹500", duration: "7 to 21 days", group: "licence", icon: CircleUserRound },
  { title: "Renew a Driving Licence", description: "Apply up to 1 year before expiry. A medical certificate is required for transport categories and applicants over 40.", href: "/licence", mode: "faceless", fee: "₹200", duration: "5 to 10 days", group: "licence", icon: RefreshCw },
  { title: "Check a Vehicle", description: "See registration status, fuel type, insurance, PUC, and finance status without signing in.", href: "/vehicle/lookup", mode: "contactless", fee: "Free", duration: "Under 1 min", group: "vehicle", icon: Car },
  { title: "Transfer Vehicle Ownership", description: "Run the pre-purchase checks before money changes hands, then complete the 2-party handover record.", href: "/vehicle/transfer", mode: "faceless", fee: "From ₹150", duration: "7 to 30 days", group: "vehicle", icon: FileCheck2 },
  { title: "Book a PUC Check", description: "Use a designated centre. Most successful tests link to the vehicle record on the same day.", href: "/vehicle/puc", mode: "visit", fee: "From ₹60", duration: "20 to 40 min", group: "vehicle", icon: Gauge },
  { title: "Review and Pay Challans", description: "Check camera evidence before paying. A paid challan updates the vehicle transfer check in this prototype.", href: "/challans", mode: "contactless", fee: "Fine amount", duration: "5 to 10 min", group: "challan", icon: ReceiptText },
  { title: "Track an Application", description: "See the present state, service clock, officer action, and escalation point in one thread.", href: "/account/applications", mode: "faceless", fee: "Free", duration: "Live status", group: "support", icon: ShieldCheck },
  { title: "Golden Hour Emergency Card", description: "Keep vehicle, insurance, emergency contact, PM-RAHAT, and designated-hospital guidance available offline.", href: "/sos", mode: "contactless", fee: "Free", duration: "Immediate", group: "support", icon: HeartPulse },
  { title: "Assisted Mode", description: "Describe the situation in Hindi or English. The assistant routes you without guessing fees, law, or eligibility.", href: "/assist", mode: "contactless", fee: "Free", duration: "Under 2 min", group: "support", icon: Sparkles },
  { title: "Check Fees Before Applying", description: "See central fees and any encoded state variation before starting a service.", href: "/services?mode=all", mode: "contactless", fee: "Free", duration: "Under 1 min", group: "support", icon: BadgeIndianRupee },
  { title: "Manage Vehicle Documents", description: "Keep digital RC, PUC, insurance, and issued licences together after DigiLocker consent.", href: "/account", mode: "contactless", fee: "Free", duration: "2 to 5 min", group: "vehicle", icon: Bike },
];

export const modeLabel: Record<DeliveryMode, string> = { contactless: "Contactless", faceless: "Faceless", visit: "Needs a visit" };
