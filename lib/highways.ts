/**
 * Eleven major national highways used by the landing page corridor visualisation.
 * Coordinates are city centroids, not carriageway geometry. Route lengths and broad
 * alignments follow published MoRTH and NHAI corridor references.
 */

export type City = { id: string; name: string; state: string; longitude: number; latitude: number };

export const cities: readonly City[] = [
  { id: "srinagar", name: "Srinagar", state: "JK", longitude: 74.7973, latitude: 34.0837 },
  { id: "amritsar", name: "Amritsar", state: "PB", longitude: 74.8723, latitude: 31.6340 },
  { id: "sangrur", name: "Sangrur", state: "PB", longitude: 75.8573, latitude: 30.2458 },
  { id: "delhi", name: "Delhi", state: "DL", longitude: 77.2090, latitude: 28.6139 },
  { id: "jaipur", name: "Jaipur", state: "RJ", longitude: 75.7873, latitude: 26.9124 },
  { id: "kota", name: "Kota", state: "RJ", longitude: 75.8648, latitude: 25.2138 },
  { id: "porbandar", name: "Porbandar", state: "GJ", longitude: 69.6293, latitude: 21.6417 },
  { id: "ahmedabad", name: "Ahmedabad", state: "GJ", longitude: 72.5714, latitude: 23.0225 },
  { id: "surat", name: "Surat", state: "GJ", longitude: 72.8311, latitude: 21.1702 },
  { id: "agra", name: "Agra", state: "UP", longitude: 78.0081, latitude: 27.1767 },
  { id: "kanpur", name: "Kanpur", state: "UP", longitude: 80.3319, latitude: 26.4499 },
  { id: "lucknow", name: "Lucknow", state: "UP", longitude: 80.9462, latitude: 26.8467 },
  { id: "prayagraj", name: "Prayagraj", state: "UP", longitude: 81.8463, latitude: 25.4358 },
  { id: "varanasi", name: "Varanasi", state: "UP", longitude: 82.9739, latitude: 25.3176 },
  { id: "patna", name: "Patna", state: "BR", longitude: 85.1376, latitude: 25.5941 },
  { id: "siliguri", name: "Siliguri", state: "WB", longitude: 88.3953, latitude: 26.7271 },
  { id: "guwahati", name: "Guwahati", state: "AS", longitude: 91.7362, latitude: 26.1445 },
  { id: "silchar", name: "Silchar", state: "AS", longitude: 92.7789, latitude: 24.8333 },
  { id: "kolkata", name: "Kolkata", state: "WB", longitude: 88.3639, latitude: 22.5726 },
  { id: "bhubaneswar", name: "Bhubaneswar", state: "OD", longitude: 85.8245, latitude: 20.2961 },
  { id: "paradip", name: "Paradip", state: "OD", longitude: 86.6114, latitude: 20.3166 },
  { id: "sambalpur", name: "Sambalpur", state: "OD", longitude: 83.9812, latitude: 21.4669 },
  { id: "nagpur", name: "Nagpur", state: "MH", longitude: 79.0882, latitude: 21.1458 },
  { id: "dhule", name: "Dhule", state: "MH", longitude: 74.7749, latitude: 20.9042 },
  { id: "mumbai", name: "Mumbai", state: "MH", longitude: 72.8777, latitude: 19.0760 },
  { id: "pune", name: "Pune", state: "MH", longitude: 73.8567, latitude: 18.5204 },
  { id: "aurangabad", name: "Chhatrapati Sambhajinagar", state: "MH", longitude: 75.3433, latitude: 19.8762 },
  { id: "solapur", name: "Solapur", state: "MH", longitude: 75.9064, latitude: 17.6599 },
  { id: "indore", name: "Indore", state: "MP", longitude: 75.8577, latitude: 22.7196 },
  { id: "raipur", name: "Raipur", state: "CG", longitude: 81.6296, latitude: 21.2514 },
  { id: "hyderabad", name: "Hyderabad", state: "TS", longitude: 78.4867, latitude: 17.3850 },
  { id: "vijayawada", name: "Vijayawada", state: "AP", longitude: 80.6480, latitude: 16.5062 },
  { id: "machilipatnam", name: "Machilipatnam", state: "AP", longitude: 81.1389, latitude: 16.1875 },
  { id: "visakhapatnam", name: "Visakhapatnam", state: "AP", longitude: 83.2185, latitude: 17.6868 },
  { id: "hubballi", name: "Hubballi", state: "KA", longitude: 75.1240, latitude: 15.3647 },
  { id: "ankola", name: "Ankola", state: "KA", longitude: 74.3000, latitude: 14.6600 },
  { id: "mangaluru", name: "Mangaluru", state: "KA", longitude: 74.8560, latitude: 12.9141 },
  { id: "hassan", name: "Hassan", state: "KA", longitude: 76.1004, latitude: 13.0033 },
  { id: "bengaluru", name: "Bengaluru", state: "KA", longitude: 77.5946, latitude: 12.9716 },
  { id: "vellore", name: "Vellore", state: "TN", longitude: 79.1325, latitude: 12.9165 },
  { id: "chennai", name: "Chennai", state: "TN", longitude: 80.2707, latitude: 13.0827 },
  { id: "madurai", name: "Madurai", state: "TN", longitude: 78.1198, latitude: 9.9252 },
  { id: "kanyakumari", name: "Kanyakumari", state: "TN", longitude: 77.5385, latitude: 8.0883 },
  { id: "panaji", name: "Panaji", state: "GA", longitude: 73.8278, latitude: 15.4909 },
  { id: "kochi", name: "Kochi", state: "KL", longitude: 76.2673, latitude: 9.9312 },
  { id: "thiruvananthapuram", name: "Thiruvananthapuram", state: "KL", longitude: 76.9366, latitude: 8.5241 },
];

export type Corridor = {
  id: string; name: string; code: string; lengthKm: number; from: string; to: string;
  path: string[]; states: string[]; note: string; image: string; imageAlt: string;
};

const expressway = "/infra/expressway.webp";
const interchange = "/infra/interchange.webp";
const seaBridge = "/infra/sea-bridge.webp";

export const corridors: readonly Corridor[] = [
  { id:"nh44", code:"NH 44", name:"North-South national spine", lengthKm:4113, from:"Srinagar", to:"Kanyakumari", path:["srinagar","amritsar","delhi","agra","nagpur","hyderabad","bengaluru","madurai","kanyakumari"], states:["JK","PB","HR","DL","UP","MP","MH","TS","AP","KA","TN"], note:"India's longest national highway links the Kashmir valley to the southern tip through Delhi, Hyderabad, and Bengaluru.", image:expressway, imageAlt:"Aerial view of a divided national highway through farmland" },
  { id:"nh27", code:"NH 27", name:"East-West national spine", lengthKm:3507, from:"Porbandar", to:"Silchar", path:["porbandar","ahmedabad","jaipur","lucknow","patna","siliguri","guwahati","silchar"], states:["GJ","RJ","MP","UP","BR","WB","AS"], note:"The east-west corridor joins Gujarat's coast with Assam through the northern plains and the Siliguri gateway.", image:interchange, imageAlt:"Aerial view of a multi-level highway interchange at dusk" },
  { id:"nh48", code:"NH 48", name:"Delhi-Chennai corridor", lengthKm:2807, from:"Delhi", to:"Chennai", path:["delhi","jaipur","ahmedabad","mumbai","pune","bengaluru","chennai"], states:["DL","HR","RJ","GJ","MH","KA","TN"], note:"A major passenger and freight route connecting Delhi, the western ports, Bengaluru, and Chennai.", image:expressway, imageAlt:"Aerial view of a broad expressway with light traffic" },
  { id:"nh52", code:"NH 52", name:"Northern and western interior corridor", lengthKm:2317, from:"Sangrur", to:"Ankola", path:["sangrur","jaipur","kota","indore","aurangabad","hubballi","ankola"], states:["PB","HR","RJ","MP","MH","KA"], note:"This long interior route links Punjab and Rajasthan with central India and Karnataka's west coast.", image:interchange, imageAlt:"Road lanes flowing through a large highway junction" },
  { id:"nh30", code:"NH 30", name:"Northern plains to the Deccan", lengthKm:2040, from:"Uttarakhand corridor", to:"Andhra Pradesh corridor", path:["lucknow","prayagraj","varanasi","raipur","hyderabad","vijayawada"], states:["UK","UP","MP","CG","TS","AP"], note:"NH 30 carries north-south movement from the Gangetic plain through central India toward Telangana and Andhra Pradesh.", image:expressway, imageAlt:"A modern highway passing through rolling countryside" },
  { id:"nh53", code:"NH 53", name:"Hajira-Paradip freight corridor", lengthKm:1795, from:"Hajira", to:"Paradip", path:["surat","dhule","nagpur","raipur","sambalpur","paradip"], states:["GJ","MH","CG","OD"], note:"The corridor connects western and eastern ports through Maharashtra, Chhattisgarh, and Odisha.", image:interchange, imageAlt:"Freight traffic using a modern national highway interchange" },
  { id:"nh16", code:"NH 16", name:"Eastern coastal corridor", lengthKm:1764, from:"Kolkata", to:"Chennai", path:["kolkata","bhubaneswar","visakhapatnam","vijayawada","chennai"], states:["WB","OD","AP","TN"], note:"Part of the Golden Quadrilateral, NH 16 follows the Bay of Bengal coast between Kolkata and Chennai.", image:seaBridge, imageAlt:"A coastal highway and bridge running beside open water" },
  { id:"nh66", code:"NH 66", name:"Western coastal corridor", lengthKm:1622, from:"Panvel", to:"Kanyakumari", path:["mumbai","panaji","mangaluru","kochi","thiruvananthapuram","kanyakumari"], states:["MH","GA","KA","KL","TN"], note:"The western coastal highway links Konkan, Goa, coastal Karnataka, and Kerala before reaching Kanyakumari.", image:seaBridge, imageAlt:"A coastal road crossing water near a green shoreline" },
  { id:"nh19", code:"NH 19", name:"Delhi-Kolkata trunk route", lengthKm:1435, from:"Delhi", to:"Kolkata", path:["delhi","agra","kanpur","prayagraj","varanasi","kolkata"], states:["DL","HR","UP","BR","JH","WB"], note:"A historic trunk corridor, now part of the Golden Quadrilateral between Delhi and Kolkata.", image:expressway, imageAlt:"Long-distance traffic on a divided highway at sunrise" },
  { id:"nh65", code:"NH 65", name:"Pune-Machilipatnam corridor", lengthKm:926, from:"Pune", to:"Machilipatnam", path:["pune","solapur","hyderabad","vijayawada","machilipatnam"], states:["MH","KA","TS","AP"], note:"NH 65 joins Pune and Hyderabad with the Krishna delta and the Bay of Bengal coast.", image:interchange, imageAlt:"An urban highway interchange with multiple connecting ramps" },
  { id:"nh75", code:"NH 75", name:"Mangaluru-Bengaluru-Vellore corridor", lengthKm:533, from:"Mangaluru", to:"Vellore", path:["mangaluru","hassan","bengaluru","vellore"], states:["KA","TN"], note:"A key Karnataka corridor crossing the Western Ghats and Bengaluru before continuing toward Vellore.", image:expressway, imageAlt:"A national highway winding through green hill country" },
];

export function cityById(id: string): City | undefined {
  return cities.find((city) => city.id === id);
}
