"use client";

import Link from "next/link";
import { AlertTriangle, Check, Copy, Scale, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { useLocale } from "@/components/locale/locale-provider";
import { commitmentFor, formatCommitmentDate, type RtsServiceKey } from "@/lib/rts";

const CATEGORIES: { value: RtsServiceKey | "other"; label: string }[] = [
  { value: "learner-licence", label: "Learner’s licence" },
  { value: "driving-licence", label: "Driving licence" },
  { value: "licence-renewal", label: "Licence renewal" },
  { value: "vehicle-transfer", label: "Ownership transfer" },
  { value: "noc", label: "No objection certificate" },
  { value: "duplicate-rc", label: "Duplicate registration certificate" },
  { value: "other", label: "Something else" },
];

/**
 * Grievance filing, anchored to the Right to Services commitment rather than to a free-text
 * complaint box. Naming the missed statutory date is what makes a grievance actionable, so
 * the form computes it and puts it in the citizen's own words.
 */
export function GrievanceForm() {
  const { region } = useLocale();
  const { persona, signedIn } = useDemoState();
  const [category, setCategory] = useState<RtsServiceKey | "other">("learner-licence");
  const [reference, setReference] = useState("");
  const [filedOn, setFiledOn] = useState("");
  const [detail, setDetail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ticket, setTicket] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const commitment = category === "other" ? null : commitmentFor(category, region.code, filedOn ? new Date(`${filedOn}T00:00:00.000Z`) : new Date());
  const overdue = commitment ? new Date(`${commitment.guaranteedBy}T00:00:00.000Z`) < new Date() : false;

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (reference.trim().length < 4) next.reference = "Enter the application or challan number the grievance is about.";
    if (!filedOn) next.filedOn = "Enter the date you applied, so the commitment date can be computed.";
    if (detail.trim().length < 20) next.detail = "Describe what has happened in at least 20 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setTicket(`GRV-${region.code}-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`);
  }

  const draft = commitment
    ? `Grievance regarding application ${reference || "[number]"}.\n\nService: ${CATEGORIES.find((item) => item.value === category)?.label}\nFiled on: ${filedOn || "[date]"}\nCommitted date under ${commitment.authority}: ${formatCommitmentDate(commitment.guaranteedBy)}\n\n${detail}\n\nThe statutory commitment for this service has passed. I request an update and a revised date.`
    : detail;

  if (ticket) return <div className="rounded-lg border-2 border-green bg-green-10 p-6 sm:p-8">
    <span className="grid size-12 place-items-center rounded-full bg-green text-white"><Check className="size-6" aria-hidden="true" /></span>
    <h2 className="mt-4 text-2xl font-bold">Grievance recorded</h2>
    <p className="mt-2 text-ink-2">A real service would route this to the nodal officer for {region.name} and start a response clock of its own.</p>
    <p className="mono mt-4 rounded border border-green/30 bg-white p-3 font-semibold">{ticket}</p>
    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
      <Button
        variant="secondary" className="flex-1"
        onClick={() => { void navigator.clipboard.writeText(draft).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 2500); }); }}
      >
        <Copy className="size-5" aria-hidden="true" />{copied ? "Copied" : "Copy the grievance text"}
      </Button>
      <Link href="/account/applications" className={`${buttonVariants({ variant: "quiet" })} flex-1`}>Back to my applications</Link>
    </div>
    <p className="mt-4 text-xs text-ink-2">No grievance was filed with any authority. This prototype records nothing outside your browser.</p>
  </div>;

  return <form onSubmit={submit} className="rounded-lg border border-line bg-surface p-6 shadow-1 sm:p-8">
    <h2 className="text-2xl font-bold">File a grievance</h2>
    <p className="mt-2 text-ink-2">
      A grievance carries weight when it names the date the office committed to. Give us the service and
      when you applied, and we will compute that date for {region.name} and put it in the letter.
    </p>

    {!signedIn && <p className="mt-4 rounded border border-amber bg-amber-10 p-3 text-sm text-ink-2">
      You are not signed in, so nothing will be attached to an account. The draft still works.
    </p>}

    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="grievance-category" className="text-sm font-semibold">Which service</label>
        <select id="grievance-category" value={category} onChange={(event) => setCategory(event.target.value as RtsServiceKey | "other")} className="field mt-1.5">
          {CATEGORIES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="grievance-reference" className="text-sm font-semibold">Application or challan number</label>
        <input
          id="grievance-reference" value={reference} onChange={(event) => setReference(event.target.value)}
          className="field mono mt-1.5" placeholder="LL-KA05-2026-0000" autoComplete="off"
          aria-invalid={Boolean(errors.reference)} aria-describedby="grievance-reference-error"
        />
        {errors.reference && <p id="grievance-reference-error" role="alert" className="mt-1.5 font-bold text-red">{errors.reference}</p>}
      </div>
      <div>
        <label htmlFor="grievance-filed" className="text-sm font-semibold">Date you applied</label>
        <input
          id="grievance-filed" type="date" value={filedOn} onChange={(event) => setFiledOn(event.target.value)}
          className="field mt-1.5" max={new Date().toISOString().slice(0, 10)}
          aria-invalid={Boolean(errors.filedOn)} aria-describedby="grievance-filed-error"
        />
        {errors.filedOn && <p id="grievance-filed-error" role="alert" className="mt-1.5 font-bold text-red">{errors.filedOn}</p>}
      </div>
      <div>
        <span className="text-sm font-semibold">Committed date</span>
        <p className={`field mt-1.5 flex items-center ${overdue ? "border-red bg-red-10 font-bold text-red" : "text-ink-2"}`}>
          {commitment && filedOn ? formatCommitmentDate(commitment.guaranteedBy) : "Pick a date to compute"}
        </p>
      </div>
    </div>

    {commitment && filedOn && <p className={`mt-4 flex gap-2 rounded border p-3 text-sm ${overdue ? "border-red bg-red-10" : "border-line bg-bg"}`}>
      {overdue ? <AlertTriangle className="size-5 shrink-0 text-red" aria-hidden="true" /> : <Scale className="size-5 shrink-0 text-ink-2" aria-hidden="true" />}
      <span className="text-ink-2">
        {overdue
          ? <><b className="text-red">The commitment has passed.</b> Under the {commitment.authority}, this is grounds for escalation.</>
          : <>Under the {commitment.authority} this service is committed to {commitment.workingDays} working days. Escalation is justified once that date passes.</>}
      </span>
    </p>}

    <div className="mt-5">
      <label htmlFor="grievance-detail" className="text-sm font-semibold">What has happened</label>
      <textarea
        id="grievance-detail" value={detail} onChange={(event) => setDetail(event.target.value)}
        rows={4} className="field mt-1.5" placeholder="Describe what you have done so far and what has not moved…"
        aria-invalid={Boolean(errors.detail)} aria-describedby="grievance-detail-error"
      />
      {errors.detail && <p id="grievance-detail-error" role="alert" className="mt-1.5 font-bold text-red">{errors.detail}</p>}
    </div>

    <Button type="submit" size="lg" className="mt-6"><Send className="size-5" aria-hidden="true" />Record grievance</Button>
    <p className="mt-3 text-xs text-ink-3">Nothing is sent to any authority. The draft stays in your browser.</p>
  </form>;
}
