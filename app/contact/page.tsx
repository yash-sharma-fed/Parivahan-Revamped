import type { Metadata } from "next";
import { Mail, PhoneCall } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { GrievanceForm } from "@/components/contact/grievance-form";
import { helplines } from "@/lib/facts";

export const metadata: Metadata = {
  title: "Contact and Grievance",
  description: "Helplines, escalation routes, and a grievance anchored to your state's Right to Services commitment.",
};

const desks = [
  { area: "Licence services", detail: "Learner’s licence, driving licence, renewal", channel: "Sarathi helpdesk" },
  { area: "Vehicle services", detail: "Registration, transfer, fitness, permits", channel: "Vahan helpdesk" },
  { area: "Challans", detail: "Camera penalties and virtual court", channel: "eChallan helpdesk" },
];

export default function ContactPage() {
  return <>
    <PageHeader
      eyebrow="Contact and Grievance"
      title="Reach a Person, or Escalate With Evidence"
      description="Helplines for the urgent, and a grievance route that names the statutory date your office committed to."
    />
    <div className="page-wrap section-space grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <GrievanceForm />

      <aside className="space-y-4">
        <section className="rounded-lg border-2 border-red bg-red-10 p-5">
          <h2 className="font-bold text-red">If someone is hurt, call first</h2>
          <ul className="mt-3 space-y-3">
            {helplines.map((line) => <li key={line.number}>
              <a href={`tel:${line.number}`} className="flex items-center gap-3 text-ink no-underline">
                <PhoneCall className="size-5 shrink-0 text-red" aria-hidden="true" />
                <span>
                  <span className="mono block text-xl font-bold">{line.number}</span>
                  <span className="block text-sm text-ink-2">{line.detail}</span>
                </span>
              </a>
            </li>)}
          </ul>
        </section>

        <section className="rounded-lg border border-line bg-surface p-5 shadow-1">
          <h2 className="font-semibold">Which desk handles what</h2>
          <dl className="mt-3 space-y-3 text-sm">
            {desks.map((desk) => <div key={desk.area}>
              <dt className="font-semibold">{desk.area}</dt>
              <dd className="text-ink-2">{desk.detail}</dd>
              <dd className="mt-0.5 flex items-center gap-1.5 text-ink-3"><Mail className="size-3.5" aria-hidden="true" />{desk.channel}</dd>
            </div>)}
          </dl>
          <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
            Desk addresses are synthetic here. The live portal publishes real helpdesk addresses on its contact page.
          </p>
        </section>
      </aside>
    </div>
  </>;
}
