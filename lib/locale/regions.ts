/**
 * States, union territories, and the languages a citizen is most likely to want there.
 *
 * Language is deliberately not bound to the region. Someone from Haryana living in Bengaluru
 * still reads Haryanvi, so the dialog surfaces the region's languages first and then offers
 * every other language below. `languages` is a prompt, never a restriction.
 */

export type Language = { code: string; english: string; native: string };

export const languages: readonly Language[] = [
  { code: "en", english: "English", native: "English" },
  { code: "hi", english: "Hindi", native: "हिन्दी" },
  { code: "bn", english: "Bengali", native: "বাংলা" },
  { code: "mr", english: "Marathi", native: "मराठी" },
  { code: "te", english: "Telugu", native: "తెలుగు" },
  { code: "ta", english: "Tamil", native: "தமிழ்" },
  { code: "gu", english: "Gujarati", native: "ગુજરાતી" },
  { code: "kn", english: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", english: "Malayalam", native: "മലയാളം" },
  { code: "or", english: "Odia", native: "ଓଡ଼ିଆ" },
  { code: "pa", english: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "as", english: "Assamese", native: "অসমীয়া" },
  { code: "ur", english: "Urdu", native: "اردو" },
  { code: "sat", english: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ" },
  { code: "mai", english: "Maithili", native: "मैथिली" },
  { code: "ks", english: "Kashmiri", native: "کٲشُر" },
  { code: "doi", english: "Dogri", native: "डोगरी" },
  { code: "kok", english: "Konkani", native: "कोंकणी" },
  { code: "mni", english: "Manipuri", native: "ꯃꯤꯇꯩꯂꯣꯟ" },
  { code: "brx", english: "Bodo", native: "बर’" },
  { code: "ne", english: "Nepali", native: "नेपाली" },
  { code: "sd", english: "Sindhi", native: "سنڌي" },
  { code: "sa", english: "Sanskrit", native: "संस्कृतम्" },
  { code: "bgc", english: "Haryanvi", native: "हरियाणवी" },
  { code: "bho", english: "Bhojpuri", native: "भोजपुरी" },
  { code: "mag", english: "Magahi", native: "मगही" },
  { code: "awa", english: "Awadhi", native: "अवधी" },
  { code: "raj", english: "Rajasthani", native: "राजस्थानी" },
  { code: "hne", english: "Chhattisgarhi", native: "छत्तीसगढ़ी" },
  { code: "gbm", english: "Garhwali", native: "गढ़वळि" },
  { code: "kfy", english: "Kumaoni", native: "कुमाऊँनी" },
  { code: "tcy", english: "Tulu", native: "ತುಳು" },
  { code: "kfa", english: "Kodava", native: "ಕೊಡವ" },
  { code: "lus", english: "Mizo", native: "Mizo ṭawng" },
  { code: "kha", english: "Khasi", native: "Ka Ktien Khasi" },
  { code: "grt", english: "Garo", native: "A·chik" },
  { code: "trp", english: "Kokborok", native: "কক্বরক" },
  { code: "nag", english: "Nagamese", native: "Nagamese" },
  { code: "sit", english: "Sikkimese", native: "འབྲས་ལྗོངས་སྐད" },
  { code: "lbj", english: "Ladakhi", native: "ལ་དྭགས་སྐད" },
  { code: "bfy", english: "Bagheli", native: "बघेली" },
  { code: "adi", english: "Adi", native: "Adi" },
];

const byCode = new Map(languages.map((language) => [language.code, language]));
export function getLanguage(code: string): Language {
  return byCode.get(code) ?? languages[0]!;
}

export type Region = {
  /** Vehicle registration prefix, which is also the rule-pack key. */
  code: string;
  name: string;
  kind: "state" | "ut";
  /** Languages most likely wanted here, best first. Never a restriction. */
  languages: readonly string[];
};

export const regions: readonly Region[] = [
  { code: "AN", name: "Andaman and Nicobar Islands", kind: "ut", languages: ["hi", "en", "bn", "ta", "te"] },
  { code: "AP", name: "Andhra Pradesh", kind: "state", languages: ["te", "en", "hi", "ur"] },
  { code: "AR", name: "Arunachal Pradesh", kind: "state", languages: ["en", "hi", "adi", "as"] },
  { code: "AS", name: "Assam", kind: "state", languages: ["as", "en", "hi", "bn", "brx"] },
  { code: "BR", name: "Bihar", kind: "state", languages: ["hi", "en", "bho", "mai", "mag", "ur"] },
  { code: "CG", name: "Chhattisgarh", kind: "state", languages: ["hi", "en", "hne", "bfy"] },
  { code: "CH", name: "Chandigarh", kind: "ut", languages: ["hi", "en", "pa"] },
  { code: "DD", name: "Dadra and Nagar Haveli and Daman and Diu", kind: "ut", languages: ["gu", "hi", "en", "mr"] },
  { code: "DL", name: "Delhi", kind: "ut", languages: ["hi", "en", "pa", "ur", "bgc"] },
  { code: "GA", name: "Goa", kind: "state", languages: ["kok", "en", "mr", "hi"] },
  { code: "GJ", name: "Gujarat", kind: "state", languages: ["gu", "en", "hi", "sd"] },
  { code: "HP", name: "Himachal Pradesh", kind: "state", languages: ["hi", "en", "pa"] },
  { code: "HR", name: "Haryana", kind: "state", languages: ["hi", "bgc", "en", "pa"] },
  { code: "JH", name: "Jharkhand", kind: "state", languages: ["hi", "en", "sat", "bho", "mag"] },
  { code: "JK", name: "Jammu and Kashmir", kind: "ut", languages: ["ur", "ks", "hi", "en", "doi"] },
  { code: "KA", name: "Karnataka", kind: "state", languages: ["kn", "en", "hi", "tcy", "kok", "kfa", "ur"] },
  { code: "KL", name: "Kerala", kind: "state", languages: ["ml", "en", "hi", "ta"] },
  { code: "LA", name: "Ladakh", kind: "ut", languages: ["lbj", "hi", "en", "ur"] },
  { code: "LD", name: "Lakshadweep", kind: "ut", languages: ["ml", "en", "hi"] },
  { code: "MH", name: "Maharashtra", kind: "state", languages: ["mr", "en", "hi", "kok", "ur"] },
  { code: "ML", name: "Meghalaya", kind: "state", languages: ["en", "kha", "grt", "hi", "as"] },
  { code: "MN", name: "Manipur", kind: "state", languages: ["mni", "en", "hi"] },
  { code: "MP", name: "Madhya Pradesh", kind: "state", languages: ["hi", "en", "bfy", "awa", "ur"] },
  { code: "MZ", name: "Mizoram", kind: "state", languages: ["lus", "en", "hi"] },
  { code: "NL", name: "Nagaland", kind: "state", languages: ["en", "nag", "hi", "as"] },
  { code: "OD", name: "Odisha", kind: "state", languages: ["or", "en", "hi", "sat", "ur"] },
  { code: "PB", name: "Punjab", kind: "state", languages: ["pa", "hi", "en", "ur"] },
  { code: "PY", name: "Puducherry", kind: "ut", languages: ["ta", "en", "hi", "ml", "te"] },
  { code: "RJ", name: "Rajasthan", kind: "state", languages: ["hi", "raj", "en", "ur", "pa"] },
  { code: "SK", name: "Sikkim", kind: "state", languages: ["ne", "en", "sit", "hi"] },
  { code: "TN", name: "Tamil Nadu", kind: "state", languages: ["ta", "en", "hi", "te", "ml", "ur"] },
  { code: "TR", name: "Tripura", kind: "state", languages: ["bn", "trp", "en", "hi"] },
  { code: "TS", name: "Telangana", kind: "state", languages: ["te", "ur", "en", "hi"] },
  { code: "UK", name: "Uttarakhand", kind: "state", languages: ["hi", "en", "gbm", "kfy", "ur"] },
  { code: "UP", name: "Uttar Pradesh", kind: "state", languages: ["hi", "en", "ur", "bho", "awa"] },
  { code: "WB", name: "West Bengal", kind: "state", languages: ["bn", "en", "hi", "ne", "ur", "sat"] },
];

const regionByCode = new Map(regions.map((region) => [region.code, region]));
export function getRegion(code: string): Region {
  return regionByCode.get(code) ?? regionByCode.get("KA")!;
}

/**
 * Map the region name Vercel reports (ISO 3166-2 subdivision) onto our registration prefix.
 * Only the divergent ones need listing; identical codes fall through.
 */
const ISO_TO_RTO: Record<string, string> = {
  AN: "AN", AP: "AP", AR: "AR", AS: "AS", BR: "BR", CH: "CH", CT: "CG", DH: "DD", DL: "DL",
  GA: "GA", GJ: "GJ", HP: "HP", HR: "HR", JH: "JH", JK: "JK", KA: "KA", KL: "KL", LA: "LA",
  LD: "LD", MH: "MH", ML: "ML", MN: "MN", MP: "MP", MZ: "MZ", NL: "NL", OR: "OD", PB: "PB",
  PY: "PY", RJ: "RJ", SK: "SK", TN: "TN", TG: "TS", TR: "TR", UP: "UP", UT: "UK", WB: "WB",
};

export function rtoCodeFromIsoRegion(isoRegion: string | null | undefined): string | null {
  if (!isoRegion) return null;
  const key = isoRegion.toUpperCase().replace(/^IN-/, "");
  return ISO_TO_RTO[key] ?? (regionByCode.has(key) ? key : null);
}

/** Rough centroid per region, used to resolve a browser geolocation fix to a region. */
const CENTROIDS: Record<string, [number, number]> = {
  AN: [11.7, 92.7], AP: [15.9, 79.7], AR: [28.2, 94.7], AS: [26.2, 92.9], BR: [25.1, 85.3],
  CG: [21.3, 81.9], CH: [30.7, 76.8], DD: [20.4, 72.9], DL: [28.7, 77.1], GA: [15.3, 74.1],
  GJ: [22.3, 71.2], HP: [31.1, 77.2], HR: [29.1, 76.1], JH: [23.6, 85.3], JK: [33.8, 76.6],
  KA: [15.3, 75.7], KL: [10.9, 76.3], LA: [34.2, 77.6], LD: [10.6, 72.6], MH: [19.8, 75.7],
  ML: [25.5, 91.4], MN: [24.7, 93.9], MP: [22.97, 78.7], MZ: [23.2, 92.9], NL: [26.2, 94.6],
  OD: [20.9, 85.1], PB: [31.1, 75.3], PY: [11.9, 79.8], RJ: [27.0, 74.2], SK: [27.5, 88.5],
  TN: [11.1, 78.7], TR: [23.9, 91.6], TS: [18.1, 79.0], UK: [30.1, 79.0], UP: [26.8, 80.9],
  WB: [22.99, 87.9],
};

export function nearestRegion(latitude: number, longitude: number): string {
  let best = "KA";
  let bestDistance = Infinity;
  for (const [code, [lat, lon]] of Object.entries(CENTROIDS)) {
    const distance = (lat - latitude) ** 2 + (lon - longitude) ** 2;
    if (distance < bestDistance) { bestDistance = distance; best = code; }
  }
  return best;
}
