/**
 * Published figures about Indian road transport, used by the landing page.
 *
 * Every number here is a real published figure with the source it came from, because a
 * statistics band on a civic site is worthless if the reader cannot check it. Nothing is
 * invented: where a current national figure could not be verified (total registered
 * vehicles, for instance) it is left out rather than estimated.
 *
 * The framing is deliberately about what the network is and what it protects, not about
 * casualty counts. This page is the front door to a transport service, not a safety report.
 */

export type Stat = {
  id: string;
  value: number;
  unit?: string;
  prefix?: string;
  label: string;
  detail: string;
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
    detail: "Up from 93 km in 2014, a thirty-fold increase.",
  },
  {
    id: "rtos",
    value: 1100,
    prefix: "Over ",
    label: "Regional transport offices",
    detail: "Every license and registration passes through one of them.",
  },
];

/** Flagship corridors, used as the visual showcase. Facts are as published. */
export type Landmark = {
  id: string;
  name: string;
  location: string;
  headline: string;
  detail: string;
  image: string;
  alt: string;
};

export const landmarks: readonly Landmark[] = [
  {
    id: "ganga",
    name: "Ganga Expressway",
    location: "Uttar Pradesh",
    headline: "1,049 km",
    detail: "The longest expressway in Uttar Pradesh, opened in April 2026, linking Meerut to Prayagraj.",
    image: "/infra/expressway.webp",
    alt: "An aerial view of a new six-lane concrete expressway running through green farmland at golden hour",
  },
  {
    id: "atal",
    name: "Atal Setu",
    location: "Maharashtra",
    headline: "21.8 km",
    detail: "India's longest bridge, opened in January 2024. It cuts the Sewri to Nhava Sheva crossing from about 2 hours to roughly 20 minutes.",
    image: "/infra/sea-bridge.webp",
    alt: "An aerial view of a long modern sea bridge with a cable-stayed span crossing open water toward a coastal skyline",
  },
  {
    id: "urban",
    name: "Urban corridors",
    location: "Nationwide",
    headline: "43,512 km",
    detail: "National highways now four-laned or wider, more than double the 18,371 km of 2014.",
    image: "/infra/interchange.webp",
    alt: "An aerial view of a multi-level expressway interchange at dusk with light trails and a city skyline beyond",
  },
];

/** Protections a citizen is entitled to, framed as cover rather than casualty. */
export const protections = {
  rahatCover: 150000,
  rahatDays: 7,
  rahVeerReward: 25000,
  goldenHourMinutes: 60,
};

export const sources: readonly { label: string; href: string }[] = [
  { label: "MoRTH Year End Review", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209837" },
  { label: "Parivahan Sewa", href: "https://parivahan.gov.in/" },
];

export type Contact = {
  id: string;
  role: string;
  name: string;
  office: string;
  note: string;
  href?: string;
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
