/**
 * Published figures about Indian road transport, used by the landing page.
 *
 * Every number here is a real published figure with the source it came from, because a
 * statistics band on a civic site is worthless if the reader cannot check it. Nothing in
 * this file is invented: where a current national figure could not be verified (total
 * registered vehicles, for instance) it is simply left out rather than estimated.
 */

export type Stat = {
  id: string;
  /** Numeric value the counter animates to. */
  value: number;
  /** Rendered after the animated number, e.g. "lakh km". */
  unit?: string;
  prefix?: string;
  label: string;
  detail: string;
  /** Decimal places to show while counting. */
  decimals?: number;
};

export const networkStats: readonly Stat[] = [
  {
    id: "network",
    value: 66.71,
    decimals: 2,
    unit: "lakh km",
    label: "Total road network",
    detail: "The second largest road network in the world.",
  },
  {
    id: "highways",
    value: 146560,
    unit: "km",
    label: "National highways",
    detail: "Up from 91,287 km in 2014, a rise of about 61%.",
  },
  {
    id: "expressways",
    value: 3052,
    unit: "km",
    label: "Access-controlled expressways",
    detail: "Up from 93 km in 2014.",
  },
  {
    id: "rtos",
    value: 1100,
    prefix: "Over ",
    label: "Regional transport offices",
    detail: "Every licence and registration passes through one of them.",
  },
];

export const safetyFacts = {
  deaths2024: 177175,
  accidents2024: 487707,
  injuries2024: 471441,
  deathsPerDay: 485,
  overSpeedingShare: 70,
  rahatCover: 150000,
  rahatDays: 7,
  rahVeerReward: 25000,
  goldenHourMinutes: 60,
};

export const sources: readonly { label: string; href: string }[] = [
  { label: "MoRTH Year End Review", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209837" },
  { label: "Road Accidents in India 2024", href: "https://morth.gov.in/road-accident-in-india" },
  { label: "Parivahan Sewa", href: "https://parivahan.gov.in/" },
];

export type Contact = {
  id: string;
  role: string;
  name: string;
  office: string;
  note: string;
  href?: string;
  /** True when the person named actually holds this public office. */
  real: boolean;
};

export const leadership: readonly Contact[] = [
  {
    id: "minister",
    role: "Union Minister",
    name: "Nitin Gadkari",
    office: "Ministry of Road Transport and Highways",
    note: "Holds the portfolio at the centre. Public information, reproduced for context only.",
    href: "https://morth.gov.in/",
    real: true,
  },
  {
    id: "ministry",
    role: "Nodal portal",
    name: "Parivahan Sewa",
    office: "Vahan and Sarathi, MoRTH",
    note: "The live national portal this prototype reimagines. It is not connected to this site.",
    href: "https://parivahan.gov.in/",
    real: true,
  },
];

export const helplines: readonly { number: string; label: string; detail: string }[] = [
  { number: "112", label: "Emergency response", detail: "Police, fire, and ambulance across India." },
  { number: "1033", label: "National highway helpline", detail: "Breakdown, crash, or medical help on a national highway." },
];
