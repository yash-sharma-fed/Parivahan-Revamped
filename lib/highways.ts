/**
 * National corridor reference data.
 *
 * Rendered as a schematic network rather than a geographic map. Depicting Indian borders
 * carries real legal exposure if any boundary is drawn wrongly, and a boundary dataset
 * would add hundreds of kilobytes for no gain here. Cities are placed on a stylised grid
 * that reads like the country without claiming to be a survey of it.
 *
 * Lengths and routes are as published by NHAI and MoRTH.
 */

export type City = { id: string; name: string; state: string; x: number; y: number };

/** Schematic positions in a 100 x 130 space. Suggestive of geography, not a projection. */
export const cities: readonly City[] = [
  { id: "srinagar", name: "Srinagar", state: "JK", x: 26, y: 6 },
  { id: "amritsar", name: "Amritsar", state: "PB", x: 24, y: 18 },
  { id: "delhi", name: "Delhi", state: "DL", x: 33, y: 27 },
  { id: "jaipur", name: "Jaipur", state: "RJ", x: 25, y: 34 },
  { id: "porbandar", name: "Porbandar", state: "GJ", x: 8, y: 52 },
  { id: "ahmedabad", name: "Ahmedabad", state: "GJ", x: 17, y: 46 },
  { id: "agra", name: "Agra", state: "UP", x: 38, y: 33 },
  { id: "lucknow", name: "Lucknow", state: "UP", x: 48, y: 32 },
  { id: "patna", name: "Patna", state: "BR", x: 60, y: 36 },
  { id: "siliguri", name: "Siliguri", state: "WB", x: 71, y: 32 },
  { id: "silchar", name: "Silchar", state: "AS", x: 83, y: 36 },
  { id: "kolkata", name: "Kolkata", state: "WB", x: 68, y: 45 },
  { id: "nagpur", name: "Nagpur", state: "MH", x: 40, y: 52 },
  { id: "mumbai", name: "Mumbai", state: "MH", x: 20, y: 60 },
  { id: "pune", name: "Pune", state: "MH", x: 23, y: 64 },
  { id: "hyderabad", name: "Hyderabad", state: "TS", x: 38, y: 66 },
  { id: "visakhapatnam", name: "Visakhapatnam", state: "AP", x: 55, y: 62 },
  { id: "bengaluru", name: "Bengaluru", state: "KA", x: 33, y: 82 },
  { id: "mangaluru", name: "Mangaluru", state: "KA", x: 24, y: 80 },
  { id: "chennai", name: "Chennai", state: "TN", x: 43, y: 84 },
  { id: "kochi", name: "Kochi", state: "KL", x: 28, y: 95 },
  { id: "madurai", name: "Madurai", state: "TN", x: 35, y: 96 },
  { id: "kanyakumari", name: "Kanyakumari", state: "TN", x: 32, y: 106 },
];

export type Corridor = {
  id: string;
  name: string;
  code: string;
  lengthKm: number;
  from: string;
  to: string;
  /** City ids in order along the route. */
  path: string[];
  /** Registration prefixes of the states it passes through. */
  states: string[];
  opened?: string;
  note: string;
  image: string;
  imageAlt: string;
};

export const corridors: readonly Corridor[] = [
  {
    id: "nh44", name: "North–South Corridor", code: "NH 44",
    lengthKm: 4113, from: "Srinagar", to: "Kanyakumari",
    path: ["srinagar", "amritsar", "delhi", "agra", "nagpur", "hyderabad", "bengaluru", "madurai", "kanyakumari"],
    states: ["JK", "PB", "DL", "UP", "MP", "MH", "TS", "AP", "KA", "TN"],
    note: "The longest national highway in India, running the full length of the country from Kashmir to the southern tip.",
    image: "/infra/expressway.webp",
    imageAlt: "An aerial view of a six-lane concrete expressway running through farmland",
  },
  {
    id: "nh27", name: "East–West Corridor", code: "NH 27",
    lengthKm: 3507, from: "Porbandar", to: "Silchar",
    path: ["porbandar", "ahmedabad", "jaipur", "lucknow", "patna", "siliguri", "silchar"],
    states: ["GJ", "RJ", "UP", "BR", "WB", "AS"],
    note: "The second longest national highway, and the east–west spine of the National Highways Development Project.",
    image: "/infra/interchange.webp",
    imageAlt: "An aerial view of a multi-level highway interchange at dusk",
  },
  {
    id: "nh48", name: "Delhi–Chennai Corridor", code: "NH 48",
    lengthKm: 2807, from: "Delhi", to: "Chennai",
    path: ["delhi", "jaipur", "ahmedabad", "mumbai", "pune", "bengaluru", "chennai"],
    states: ["DL", "HR", "RJ", "GJ", "MH", "KA", "TN"],
    note: "Passes through seven states and carries a large share of India's freight between the western ports and the south.",
    image: "/infra/expressway.webp",
    imageAlt: "An aerial view of a new expressway with light traffic at golden hour",
  },
  {
    id: "gq", name: "Golden Quadrilateral", code: "GQ",
    lengthKm: 5846, from: "Delhi", to: "Delhi",
    path: ["delhi", "kolkata", "chennai", "mumbai", "delhi"],
    states: ["DL", "UP", "BR", "WB", "OD", "AP", "TN", "KA", "MH", "GJ", "RJ", "HR"],
    opened: "Substantially complete 2012",
    note: "The four-lane loop connecting Delhi, Kolkata, Chennai, and Mumbai, built under the first phase of the National Highways Development Project.",
    image: "/infra/interchange.webp",
    imageAlt: "An aerial view of a large expressway interchange with light trails",
  },
  {
    id: "atal-setu", name: "Atal Setu", code: "Sea link",
    lengthKm: 21.8, from: "Sewri, Mumbai", to: "Nhava Sheva",
    path: ["mumbai", "pune"],
    states: ["MH"],
    opened: "January 2024",
    note: "India's longest bridge. It cuts the crossing from south Mumbai to Panvel from about two hours to roughly twenty minutes.",
    image: "/infra/sea-bridge.webp",
    imageAlt: "An aerial view of a long sea bridge with a cable-stayed span",
  },
  {
    id: "ganga", name: "Ganga Expressway", code: "Expressway",
    lengthKm: 1049, from: "Meerut", to: "Prayagraj",
    path: ["delhi", "agra", "lucknow", "patna"],
    states: ["UP"],
    opened: "April 2026",
    note: "The longest expressway in Uttar Pradesh, linking the west of the state to Prayagraj in the east.",
    image: "/infra/expressway.webp",
    imageAlt: "An aerial view of a newly built expressway through green farmland",
  },
];

export function corridorsForState(stateCode: string): readonly Corridor[] {
  const code = stateCode.toUpperCase();
  return corridors.filter((corridor) => corridor.states.includes(code));
}

export function cityById(id: string): City | undefined {
  return cities.find((city) => city.id === id);
}
