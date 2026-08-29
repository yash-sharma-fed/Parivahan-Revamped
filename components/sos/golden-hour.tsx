"use client";

import Image from "next/image";
import { ClipboardCopy, Clock3, Download, HeartHandshake, Hospital, PhoneCall, ShieldCheck, Siren, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale/locale-provider";
import { Button, buttonVariants } from "@/components/ui/button";

type Stage = "idle" | "countdown" | "active";
type Panel = "hospital" | "police" | "rahveer" | "insurer";

const emergencyProfiles = {
  KA: {
    city: "Bengaluru",
    name: "Ananya Rao",
    bloodGroup: "O+",
    license: "KA05 2026 0000000",
    vehicle: "KA05 ZZ 0000, Ather 450X",
    insurer: "MitraSure General Insurance",
    policy: "MSGI-MTR-KA-26-4182",
    contact: "Rohan Rao, brother, ICE contact saved",
    allergy: "Penicillin sensitivity",
    hospital: "Victoria Hospital Trauma and Emergency Care",
    distance: "2.4 km via the emergency route",
    policeStation: "Wilson Garden Traffic Police Station",
    location: "Hosur Road, near Madiwala underpass",
    incidentTime: "29 August 2026, 8:15 PM IST",
  },
  DL: {
    city: "Delhi",
    name: "Meera Sharma",
    bloodGroup: "A+",
    license: "DL09 2026 0000000",
    vehicle: "DL09 ZZ 0000, TVS iQube",
    insurer: "Suraksha Motor Insurance",
    policy: "SMI-DL-26-7319",
    contact: "Arjun Sharma, brother, ICE contact saved",
    allergy: "No allergy recorded",
    hospital: "JPN Apex Trauma Centre, AIIMS New Delhi",
    distance: "3.1 km via the emergency route",
    policeStation: "Safdarjung Enclave Police Station",
    location: "Ring Road, near AIIMS flyover",
    incidentTime: "29 August 2026, 8:15 PM IST",
  },
} as const;

type EmergencyProfile = (typeof emergencyProfiles)[keyof typeof emergencyProfiles];

export function GoldenHour() {
  const { region } = useLocale();
  const profile = region.code === "DL" ? emergencyProfiles.DL : emergencyProfiles.KA;
  const [stage, setStage] = useState<Stage>("idle");
  const [count, setCount] = useState(3);
  const [seconds, setSeconds] = useState(86400);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (stage !== "countdown") return;
    const timer = window.setInterval(() => setCount((value) => {
      if (value <= 1) { window.clearInterval(timer); setStage("active"); return 0; }
      return value - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "active") return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  async function copyDetails() {
    if (!panel) return;
    await navigator.clipboard.writeText(panelCopy(panel, profile));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  if (stage === "idle") return <div className="page-wrap section-space"><div className="grid items-center gap-8 lg:grid-cols-2"><div><span className="eyebrow text-red">Golden Hour</span><h1 className="mt-3 max-w-xl text-balance text-4xl font-bold">Structured Help When a Bystander Knows Nothing</h1><p className="mt-4 max-w-xl text-pretty text-ink-2">The transport record already holds the vehicle, license, insurer, and emergency contact. This card brings the synthetic version together before a 112 call.</p><button className="mt-7 flex min-h-[124px] w-full max-w-lg items-center justify-center gap-4 rounded-lg bg-red p-6 text-left text-white shadow-3" onClick={() => { setCount(3); setSeconds(86400); setStage("countdown"); }}><Siren className="size-12 shrink-0" strokeWidth={1.75} aria-hidden="true"/><span><b className="block text-2xl">Press for Emergency</b><span className="mt-1 block text-sm text-white">A 3-second cancellable countdown prevents accidental activation.</span></span></button><p className="mt-4 flex max-w-lg gap-2 text-sm text-ink-3"><ShieldCheck className="size-5 shrink-0" aria-hidden="true"/>This page and its emergency card are cached for offline access after the first visit.</p></div><Image src="/illustrations/golden-hour.webp" alt="A driver stands on the shoulder of a highway at sunset making a phone call beside a car with its bonnet open, while a roadside assistance technician in high-visibility overalls works on the engine and a help van waits behind" width={1248} height={1872} priority className="mx-auto w-full max-w-sm rounded-lg shadow-2 lg:max-w-md"/></div></div>;

  if (stage === "countdown") return <div className="fixed inset-0 z-[110] grid place-items-center bg-[#101927] p-5 text-white"><div className="text-center" aria-live="assertive"><p className="eyebrow text-white/70">Emergency Card Opens In</p><p className="mono mt-4 text-8xl font-bold">{count}</p><Button variant="inverse" size="lg" className="mt-8 min-w-56" onClick={() => setStage("idle")}><X className="size-6" aria-hidden="true"/>Cancel</Button></div></div>;

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return <div className="min-h-screen bg-[#101927] pb-10 text-white">
    <header className="border-b border-white/15 bg-[#0A1321] px-4 py-3"><div className="mx-auto flex max-w-6xl items-center gap-3"><Siren className="size-6 text-[#FFB020]" aria-hidden="true"/><div><p className="font-semibold">Golden Hour Active</p><p className="text-xs text-white/65">Synthetic offline emergency record, {profile.city}</p></div><button className="ml-auto min-h-[46px] rounded-sm border border-white/40 px-4 text-sm font-semibold" onClick={() => { setStage("idle"); setPanel(null); }}>False Alarm</button></div></header>
    <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 py-6 lg:grid-cols-[1.1fr_.9fr]">
      <section className="rounded-lg bg-white p-6 text-[#101927] shadow-3">
        <p className="eyebrow text-[#4A5568]">Emergency Identity Card</p>
        <h1 className="mt-2 text-3xl font-bold">{profile.name} <span className="ml-2 rounded bg-red-10 px-2 py-1 text-xl text-red">{profile.bloodGroup}</span></h1>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2"><EmergencyItem label="Licence" value={profile.license} mono/><EmergencyItem label="Vehicle" value={profile.vehicle} mono/><EmergencyItem label="Insurer" value={profile.insurer}/><EmergencyItem label="Policy" value={profile.policy} mono/><EmergencyItem label="Emergency Contact" value={profile.contact}/><EmergencyItem label="Known Allergy" value={profile.allergy}/></dl>
        <a href="tel:112" className={`${buttonVariants({ variant:"danger", size:"lg" })} mt-6 w-full`}><PhoneCall className="size-6" aria-hidden="true"/>Call 112 Now</a>
        <p className="mt-3 text-sm text-[#4A5568]">Read the name, blood group, vehicle, location, and insurer from this card to the operator.</p>
      </section>
      <div className="space-y-4">
        <section className="rounded-lg border border-[#FFB020]/40 bg-[#17253A] p-5"><div className="flex items-start gap-3"><Clock3 className="size-7 shrink-0 text-[#FFB020]" aria-hidden="true"/><div><p className="text-sm font-semibold text-[#FFCB70]">PM-RAHAT 24-hour condition</p><p className="mono mt-2 text-3xl font-bold" aria-live="polite">{String(hours).padStart(2,"0")}:{String(minutes).padStart(2,"0")}:{String(secs).padStart(2,"0")}</p><p className="mt-2 text-sm text-white/75">First hospitalisation must occur within 24 hours. Eligible treatment is cashless up to ₹1.5 lakh for up to 7 days at a designated hospital.</p></div></div></section>
        <ActionCard icon={Hospital} title="Designated Hospital" copy={`${profile.hospital}, ${profile.distance}.`} action="Show Hospital" onClick={() => { setPanel("hospital"); setCopied(false); }}/>
        <ActionCard icon={ClipboardCopy} title="Police Intimation" copy={`${profile.policeStation} with a ready incident draft.`} action="Open Police Draft" onClick={() => { setPanel("police"); setCopied(false); }}/>
        <ActionCard icon={HeartHandshake} title="Rah-Veer Card" copy="₹25,000 eligibility and Good Samaritan protection for the bystander." action="Show Rah-Veer Card" onClick={() => { setPanel("rahveer"); setCopied(false); }}/>
        <ActionCard icon={ShieldCheck} title="Insurance Notice" copy={`${profile.insurer}, policy ${profile.policy}.`} action="Open Insurance Draft" onClick={() => { setPanel("insurer"); setCopied(false); }}/>
      </div>
      {panel && <section className="rounded-lg bg-white p-6 text-[#101927] lg:col-span-2" aria-live="polite"><div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded bg-blue-10 text-blue-70">{panel === "hospital" ? <Hospital className="size-6" aria-hidden="true"/> : <ClipboardCopy className="size-6" aria-hidden="true"/>}</span><div className="flex-1"><h2 className="text-xl font-semibold">{panelTitle(panel, profile)}</h2><p className="mt-2 whitespace-pre-line text-sm text-ink-2">{panelCopy(panel, profile)}</p><div className="mt-4 flex flex-wrap gap-2"><Button size="sm" onClick={() => void copyDetails()}><ClipboardCopy className="size-4" aria-hidden="true"/>{copied ? "Copied" : "Copy Details"}</Button><Button size="sm" variant="quiet" onClick={() => downloadDraft(panel, profile)}><Download className="size-4" aria-hidden="true"/>Download Draft</Button><Button size="sm" variant="quiet" onClick={() => setPanel(null)}>Close Card</Button></div></div></div></section>}
    </div>
    <div className="mx-auto max-w-6xl px-4 text-xs text-white/60">Hospital selection and all personal records are synthetic. Call 112 and follow the operator’s directions in a real emergency.</div>
  </div>;
}

function EmergencyItem({ label, value, mono = false }: { label:string; value:string; mono?:boolean }) {
  return <div className="rounded border border-line bg-bg p-4"><dt className="text-xs font-semibold uppercase tracking-wide text-ink-3">{label}</dt><dd className={`mt-1 font-semibold ${mono ? "mono" : ""}`}>{value}</dd></div>;
}

function ActionCard({ icon:Icon, title, copy, action, onClick }: { icon:typeof Hospital; title:string; copy:string; action:string; onClick:()=>void }) {
  return <section className="rounded-lg border border-white/15 bg-[#17253A] p-5"><div className="flex gap-3"><Icon className="size-6 shrink-0 text-[#FFB020]" aria-hidden="true"/><div className="flex-1"><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm text-white/70">{copy}</p><button className="mt-3 min-h-[46px] rounded-sm bg-[#FFB020] px-4 text-sm font-semibold text-[#101927] hover:bg-[#FFCB70]" onClick={onClick}>{action}</button></div></div></section>;
}

function panelTitle(panel: Panel, profile: EmergencyProfile) {
  if (panel === "hospital") return profile.hospital;
  if (panel === "police") return "Police Intimation Draft";
  if (panel === "rahveer") return "Rah-Veer Rights and Reward";
  return "Insurance Notice Draft";
}

function panelCopy(panel: Panel, profile: EmergencyProfile) {
  if (panel === "hospital") return `${profile.hospital}\n${profile.distance}\nPrototype designated-hospital result for ${profile.city}\nCall 112 to confirm current designation and ambulance support.`;
  if (panel === "police") return `Road accident intimation\nTime: ${profile.incidentTime}\nVehicle: ${profile.vehicle}\nLocation: ${profile.location}\nReceiving station: ${profile.policeStation}\nHospital: ${profile.hospital}\nThis prototype draft has not been sent.`;
  if (panel === "rahveer") return "A Good Samaritan who helps an eligible serious road accident victim within the golden hour may receive ₹25,000. They cannot be compelled to disclose personal details or be detained unnecessarily. Reward verification is handled by the competent authority.";
  return `First insurance notice\nInsurer: ${profile.insurer}\nPolicy: ${profile.policy}\nVehicle: ${profile.vehicle}\nTime: ${profile.incidentTime}\nLocation: ${profile.location}\nHospital: ${profile.hospital}\nPlease register this first notice and provide a claim reference. This prototype draft has not been sent.`;
}

function downloadDraft(panel: Panel, profile: EmergencyProfile) {
  const url = URL.createObjectURL(new Blob([panelCopy(panel, profile)], { type:"text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${panel}-prototype-draft.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
