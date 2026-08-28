"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Check, FileCheck2, FileWarning, Loader2, LockKeyhole, ShieldCheck, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { checkReadiness, documentsFor, serviceRequirements, type Finding, type ServiceKey } from "@/lib/documents";
import { cn } from "@/lib/utils/cn";

const SERVICES = Object.keys(serviceRequirements) as ServiceKey[];

const TONE: Record<Finding["status"], { chip: string; icon: typeof Check; ring: string }> = {
  pass: { chip: "bg-green-10 text-green", icon: Check, ring: "border-green/40" },
  warn: { chip: "bg-amber-10 text-amber", icon: AlertTriangle, ring: "border-amber" },
  fail: { chip: "bg-red-10 text-red", icon: X, ring: "border-red" },
};

/**
 * Pre-flight document check. Rather than asking a citizen to upload identity documents to a
 * prototype, it reads them through the mocked DigiLocker consent screen, then runs the
 * cross-document checks a counter officer runs: name agreement, date of birth, address,
 * expiry, and the age rule.
 *
 * Deliberately framed as a rehearsal, never an approval.
 */
export function ReadinessCheck({ initialService = "learner-licence" }: { initialService?: ServiceKey }) {
  const { persona, digilockerDocuments, signIn } = useDemoState();
  const [service, setService] = useState<ServiceKey>(initialService);
  const [stage, setStage] = useState<"consent" | "fetching" | "report">(digilockerDocuments.length ? "report" : "consent");

  const held = documentsFor(persona.id);
  const report = useMemo(() => checkReadiness(persona.id, service), [persona.id, service]);

  function fetchDocuments() {
    setStage("fetching");
    window.setTimeout(() => {
      signIn(held.map((document) => document.title));
      setStage("report");
    }, 900);
  }

  if (stage !== "report") return <div className="mx-auto max-w-xl rounded-lg border-2 border-blue-70 bg-surface p-6 shadow-2 sm:p-8">
    <span className="grid size-12 place-items-center rounded bg-blue-10 text-blue-70"><LockKeyhole className="size-6" aria-hidden="true" /></span>
    <h2 className="mt-5 text-2xl font-bold">Check your documents before you pay</h2>
    <p className="mt-2 text-ink-2">
      We read your documents from DigiLocker with your consent instead of asking you to upload them.
      Nothing is stored, and this prototype contacts no real identity service.
    </p>
    <ul className="mt-5 space-y-2">
      {held.map((document) => <li key={document.id} className="flex items-center gap-3 rounded border border-line p-3 text-sm">
        <FileCheck2 className="size-5 shrink-0 text-blue-70" aria-hidden="true" />
        <span className="font-semibold">{document.title}</span>
        <span className="ml-auto text-ink-3">{document.issuer}</span>
      </li>)}
    </ul>
    <Button className="mt-6 w-full" size="lg" onClick={fetchDocuments} disabled={stage === "fetching"}>
      {stage === "fetching"
        ? <><Loader2 className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />Reading from DigiLocker…</>
        : <>Allow and run the check<ArrowRight className="size-5" aria-hidden="true" /></>}
    </Button>
    <p className="mt-3 text-xs text-ink-3">You can revoke this at any time. This never replaces the officer&rsquo;s own verification.</p>
  </div>;

  const verdictCopy = {
    ready: { title: "Your documents are consistent", body: "Nothing in your paperwork would stop this application. The officer still verifies everything on the day." },
    "fix-first": { title: "Worth sorting one thing first", body: "Nothing blocks you outright, but the item below is the kind of thing that causes a second visit." },
    "not-ready": { title: "This would be refused at the counter", body: "Fix the items below before paying a fee or booking a slot." },
  }[report.verdict];

  const verdictTone = report.verdict === "ready" ? "border-green bg-green-10" : report.verdict === "fix-first" ? "border-amber bg-amber-10" : "border-red bg-red-10";
  const verdictInk = report.verdict === "ready" ? "text-green" : report.verdict === "fix-first" ? "text-amber" : "text-red";

  return <div className="space-y-5">
    <div>
      <p className="text-[0.68rem] font-bold uppercase tracking-[.09em] text-ink-3">Check against which service</p>
      <div className="mt-2 flex flex-wrap gap-2" role="tablist" aria-label="Service to check against">
        {SERVICES.map((key) => <button
          key={key}
          role="tab"
          aria-selected={key === service}
          onClick={() => setService(key)}
          className={cn(
            "min-h-[46px] rounded-full border px-4 text-sm font-semibold",
            key === service ? "border-blue-70 bg-blue-70 text-white" : "border-line bg-surface text-ink hover:border-blue-60",
          )}
        >{serviceRequirements[key].title}</button>)}
      </div>
    </div>

    <div className={`rounded-lg border-2 p-6 ${verdictTone}`} aria-live="polite">
      <div className="flex items-start gap-4">
        <span className={`grid size-12 shrink-0 place-items-center rounded-full bg-white ${verdictInk}`}>
          {report.verdict === "ready" ? <ShieldCheck className="size-6" aria-hidden="true" /> : <FileWarning className="size-6" aria-hidden="true" />}
        </span>
        <div>
          <h2 className={`text-xl font-bold ${verdictInk}`}>{verdictCopy.title}</h2>
          <p className="mt-1 text-sm text-ink-2">{verdictCopy.body}</p>
          <p className="mono mt-3 flex flex-wrap gap-4 text-xs text-ink-2">
            <span><b className="text-green">{report.passCount}</b> clear</span>
            {report.warnings > 0 && <span><b className="text-amber">{report.warnings}</b> to review</span>}
            {report.blockers > 0 && <span><b className="text-red">{report.blockers}</b> blocking</span>}
          </p>
        </div>
      </div>
      {report.verdict !== "not-ready" && <Link href={report.href} className={`${buttonVariants({ variant: "primary" })} mt-5`}>
        Continue to {report.title}<ArrowRight className="size-5" aria-hidden="true" />
      </Link>}
    </div>

    <ol className="space-y-3">
      {[...report.findings].sort((a, b) => rank(b.status) - rank(a.status)).map((finding) => {
        const tone = TONE[finding.status];
        return <li key={finding.id} className={`rounded border bg-surface p-4 ${finding.status === "pass" ? "border-line" : tone.ring}`}>
          <div className="flex items-start gap-3">
            <span className={`grid size-7 shrink-0 place-items-center rounded-full ${tone.chip}`}>
              <tone.icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{finding.label}</h3>
              <p className="mt-1 text-sm text-ink-2">{finding.detail}</p>
              {finding.evidence && <dl className="mt-3 space-y-1 rounded bg-bg p-3">
                {finding.evidence.map((row) => <div key={row.document + row.value} className="flex flex-wrap justify-between gap-x-4 text-sm">
                  <dt className="text-ink-2">{row.document}</dt>
                  <dd className="mono font-semibold">{row.value}</dd>
                </div>)}
              </dl>}
              {finding.fix && <p className="mt-2 text-sm"><b>Next:</b> {finding.fix}</p>}
            </div>
          </div>
        </li>;
      })}
    </ol>

    <p className="rounded border border-line bg-bg p-4 text-sm text-ink-2">
      This is a rehearsal of the counter check, not an approval. The verifying officer decides, and a
      clean result here does not guarantee acceptance.
    </p>
  </div>;
}

function rank(status: Finding["status"]) {
  return status === "fail" ? 2 : status === "warn" ? 1 : 0;
}
