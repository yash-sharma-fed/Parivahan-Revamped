"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Check, ChevronLeft, ChevronRight, Download, FileSignature, Loader2 } from "lucide-react";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { RuleReportView } from "./rule-report-view";
import { formatPlate, vehicleRuleInput, type Persona } from "@/lib/personas";
import type { RuleReport } from "@/lib/rules/schema";

const steps = ["Pre-purchase Check", "Buyer Details", "Forms and Consent", "Handover Receipt"];
const HANDOVER_DATE = "28 Aug 2026";
const HANDOVER_TIME = "5:30 PM IST";

export function TransferFlow() {
  const demo = useDemoState();
  const { persona, paidChallans, contestedChallans } = demo;
  const [step, setStep] = useState(0);
  const [buyer, setBuyer] = useState({ name: "", mobile: "", state: "Karnataka" });
  const [consent, setConsent] = useState(false);
  const [handover, setHandover] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<RuleReport | null>(null);
  const [checking, setChecking] = useState(true);
  const [acknowledged, setAcknowledged] = useState(false);

  const plate = formatPlate(persona.vehicle.registrationNumber);

  // The pre-purchase check is the same rules engine the public lookup uses, run against the
  // live challan state, so paying a challan visibly unblocks this flow.
  const runCheck = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch("/api/rules/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "vehicle", input: vehicleRuleInput(persona, { paidChallans, contestedChallans }) }),
      });
      const body = await response.json() as { data: RuleReport };
      setReport(body.data);
    } catch { setReport(null); }
    setChecking(false);
  }, [persona, paidChallans, contestedChallans]);

  useEffect(() => { void runCheck(); }, [runCheck]);

  const blockers = report?.blockers.length ?? 0;

  function next(event: FormEvent) {
    event.preventDefault();
    if (step === 0 && blockers > 0 && !acknowledged) {
      setError("Resolve the blockers above, or tick the acknowledgement to continue at your own risk.");
      return;
    }
    if (step === 1 && (buyer.name.trim().length < 3 || buyer.mobile.replace(/\D/g, "").length !== 10)) {
      setError("Enter the buyer’s full name and a 10-digit synthetic mobile number.");
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    if (step === 2 && !consent) { setError("Confirm both parties reviewed Forms 29 and 30."); return; }
    if (step === 3 && !handover) { setError("Confirm the dated handover before issuing the receipt."); return; }
    setError("");
    if (step === 3) { demo.createTransferReceipt(); setStep(4); return; }
    setStep((value) => value + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (step === 4) return <div className="page-wrap py-10"><div className="mx-auto max-w-2xl rounded-lg border border-green bg-green-10 p-8 text-center shadow-2">
    <span className="mx-auto grid size-14 place-items-center rounded-full bg-green text-white"><Check className="size-7" aria-hidden="true" /></span>
    <p className="eyebrow mt-5 text-green">Handover Recorded</p>
    <h1 className="mt-2 text-3xl font-bold">Seller’s Dated Receipt Is Ready</h1>
    <p className="mt-3 text-ink-2">Keep this with the signed forms so the seller can show when possession changed.</p>
    <p className="mt-4 rounded border border-amber bg-amber-10 p-3 text-sm font-bold text-amber">This prototype receipt has no statutory force.</p>
    <p className="mono mt-4 rounded bg-white p-3 font-semibold">HANDOVER-KA05-2026-0000</p>
    <div className="mt-6 flex flex-col gap-2 sm:flex-row">
      <Button className="flex-1" onClick={() => downloadReceipt(plate, buyer.name)}><Download className="size-5" aria-hidden="true" />Download Handover Receipt</Button>
      <Link href="/account/applications/TO-KA05-2026-0000" className={`${buttonVariants({ variant: "secondary" })} flex-1`}>Open Transfer Thread</Link>
    </div>
  </div></div>;

  return <div className="page-wrap section-space"><div className="mx-auto max-w-4xl">
    <ol className="mb-6 flex overflow-x-auto">{steps.map((label, index) => <li key={label} className={`min-w-[160px] flex-1 border-b-4 px-2 pb-3 text-xs ${index < step ? "border-green text-green" : index === step ? "border-blue-70 font-bold text-blue-70" : "border-line text-ink-3"}`}>Step {index + 1}<span className="block text-sm">{label}</span></li>)}</ol>
    <form onSubmit={next} className="rounded-lg border border-line bg-surface p-6 shadow-1 sm:p-8">
      {step === 0 && <Precheck persona={persona} report={report} checking={checking} acknowledged={acknowledged} setAcknowledged={setAcknowledged} onRecheck={() => void runCheck()} />}
      {step === 1 && <Buyer buyer={buyer} setBuyer={setBuyer} error={error} />}
      {step === 2 && <Forms consent={consent} setConsent={setConsent} error={error} />}
      {step === 3 && <Handover plate={plate} checked={handover} setChecked={setHandover} error={error} />}
      {error && step === 0 && <p role="alert" className="mt-4 rounded bg-red-10 p-3 font-bold text-red">{error}</p>}
      <div className="mt-8 flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:justify-end">
        {step > 0 && <Button variant="quiet" onClick={() => { setStep((value) => value - 1); setError(""); }}><ChevronLeft className="size-5" aria-hidden="true" />Back</Button>}
        <Button type="submit" variant={step === 0 && blockers > 0 ? "quiet" : "primary"}>
          {step === 3 ? "Issue Dated Receipt" : step === 0 && blockers > 0 ? "Continue anyway" : "Save and Continue"}
          <ChevronRight className="size-5" aria-hidden="true" />
        </Button>
      </div>
    </form>
  </div></div>;
}

function Precheck({ persona, report, checking, acknowledged, setAcknowledged, onRecheck }: {
  persona: Persona; report: RuleReport | null; checking: boolean;
  acknowledged: boolean; setAcknowledged: (value: boolean) => void; onRecheck: () => void;
}) {
  const blockers = report?.blockers.length ?? 0;
  return <section>
    <p className="eyebrow text-green">Before Money Moves</p>
    <h1 className="mt-2 text-2xl font-bold">Pre-purchase Check</h1>
    <p className="mt-2 text-sm text-ink-2">
      Live check on <span className="mono font-semibold">{formatPlate(persona.vehicle.registrationNumber)}</span>, {persona.vehicle.makeModel}. This runs the same rules the public check uses.
    </p>

    {checking && <p className="mt-6 flex items-center gap-2 text-ink-2"><Loader2 className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />Running the pre-purchase check…</p>}

    {!checking && report && <div className="mt-6"><RuleReportView report={report} subject="this transfer" /></div>}

    {!checking && blockers > 0 && <>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <Link href="/challans" className={`${buttonVariants({ variant: "primary" })} flex-1`}>Resolve the challans<ArrowRight className="size-5" aria-hidden="true" /></Link>
        <Button variant="secondary" className="flex-1" onClick={onRecheck}>Re-run the check</Button>
      </div>
      <label className="mt-4 flex min-h-[64px] items-start gap-3 rounded border border-amber bg-amber-10 p-4">
        <input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-1 size-5 accent-blue-70" />
        <span>
          <b className="text-amber">Continue with {blockers} unresolved {blockers === 1 ? "blocker" : "blockers"}</b>
          <span className="mt-1 block text-sm text-ink-2">The RTO can reject the transfer, and the seller stays liable for anything the buyer does meanwhile.</span>
        </span>
      </label>
    </>}
  </section>;
}

function Buyer({ buyer, setBuyer, error }: { buyer: { name: string; mobile: string; state: string }; setBuyer: (value: { name: string; mobile: string; state: string }) => void; error: string }) {
  return <section>
    <p className="eyebrow text-green">Party 2</p>
    <h1 className="mt-2 text-2xl font-bold">Buyer Details and Consent Route</h1>
    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="buyer-name" className="text-sm font-semibold">Buyer’s Full Name</label>
        <input id="buyer-name" name="buyer-name" value={buyer.name} onChange={(event) => setBuyer({ ...buyer, name: event.target.value })} className="field mt-1.5" placeholder="Name on identity record…" autoComplete="name" aria-invalid={Boolean(error && buyer.name.trim().length < 3)} />
      </div>
      <div>
        <label htmlFor="buyer-mobile" className="text-sm font-semibold">Buyer’s Mobile Number</label>
        <input id="buyer-mobile" name="buyer-mobile" value={buyer.mobile} onChange={(event) => setBuyer({ ...buyer, mobile: event.target.value })} className="field mt-1.5" placeholder="10-digit synthetic number…" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(error && buyer.mobile.replace(/\D/g, "").length !== 10)} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="buyer-state" className="text-sm font-semibold">Buyer’s State</label>
        <select id="buyer-state" name="buyer-state" value={buyer.state} onChange={(event) => setBuyer({ ...buyer, state: event.target.value })} className="field mt-1.5"><option>Karnataka</option><option>Maharashtra</option><option>Delhi</option></select>
      </div>
    </div>
    {error && <p role="alert" className="mt-3 rounded bg-red-10 p-3 font-bold text-red">{error}</p>}
  </section>;
}

function Forms({ consent, setConsent, error }: { consent: boolean; setConsent: (value: boolean) => void; error: string }) {
  return <section>
    <p className="eyebrow text-green">Two-party Signing</p>
    <h1 className="mt-2 text-2xl font-bold">Forms 29 and 30</h1>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="rounded border border-line p-5"><FileSignature className="size-6 text-blue-70" aria-hidden="true" /><h2 className="mt-3 font-semibold">Form 29, Seller Notice</h2><p className="mt-2 text-sm text-ink-2">The seller reports the transfer within 14 days.</p></div>
      <div className="rounded border border-line p-5"><FileSignature className="size-6 text-green" aria-hidden="true" /><h2 className="mt-3 font-semibold">Form 30, Buyer Application</h2><p className="mt-2 text-sm text-ink-2">The buyer applies within 14 days in-state or 45 days interstate.</p></div>
    </div>
    <label className={`mt-5 flex min-h-[70px] items-start gap-3 rounded border p-4 ${error ? "border-red bg-red-10" : "border-line bg-blue-05"}`}>
      <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 size-5 accent-blue-70" aria-invalid={Boolean(error)} />
      <span><b>Both parties reviewed the form data and clocks</b><span className="mt-1 block text-sm text-ink-2">The prototype records a simulated consent from the buyer.</span></span>
    </label>
    {error && <p role="alert" className="mt-2 font-bold text-red">{error}</p>}
  </section>;
}

function Handover({ plate, checked, setChecked, error }: { plate: string; checked: boolean; setChecked: (value: boolean) => void; error: string }) {
  return <section>
    <p className="eyebrow text-green">Possession Changes Hands</p>
    <h1 className="mt-2 text-2xl font-bold">Dated Handover Record</h1>
    <p className="mt-2 text-sm text-ink-2">This receipt gives the seller a clear record if a later challan arrives from somewhere they did not drive.</p>
    <dl className="mono mt-6 divide-y divide-line rounded border border-line">
      <div className="flex justify-between gap-4 p-4"><dt>Vehicle</dt><dd>{plate}</dd></div>
      <div className="flex justify-between gap-4 p-4"><dt>Handover date</dt><dd>{HANDOVER_DATE}</dd></div>
      <div className="flex justify-between gap-4 p-4"><dt>Time</dt><dd>{HANDOVER_TIME}</dd></div>
    </dl>
    <div className="mt-4 flex gap-3 rounded border border-amber bg-amber-10 p-4">
      <AlertTriangle className="size-6 shrink-0 text-amber" aria-hidden="true" />
      <p className="text-sm font-semibold text-amber">This prototype receipt has no statutory force. Signed statutory forms and the RTO record remain authoritative.</p>
    </div>
    <label className={`mt-5 flex min-h-[60px] items-center gap-3 rounded border p-4 ${error ? "border-red bg-red-10" : "border-line"}`}>
      <input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} className="size-5 accent-blue-70" aria-invalid={Boolean(error)} />
      <span className="font-semibold">Confirm possession was handed over at the date and time above</span>
    </label>
    {error && <p role="alert" className="mt-2 font-bold text-red">{error}</p>}
  </section>;
}

function downloadReceipt(plate: string, buyerName: string) {
  const content = `Prototype vehicle handover receipt\nVehicle: ${plate}\nBuyer: ${buyerName || "Not recorded"}\nDate: ${HANDOVER_DATE}, ${HANDOVER_TIME}\nReference: HANDOVER-KA05-2026-0000\nNo statutory force`;
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "prototype-handover-receipt.txt";
  link.click();
  URL.revokeObjectURL(url);
}
