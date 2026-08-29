import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ExternalLink, Mail, MapPin, PhoneCall } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { GrievanceForm } from "@/components/contact/grievance-form";
import { helplines } from "@/lib/facts";

export const metadata: Metadata = {
  title: "Contact and Support",
  description: "Official transport helpdesks, office addresses, emergency numbers, and a clear grievance route.",
};

const desks = [
  { area: "Licence services", detail: "Learner’s licence, driving licence, renewal, and Sarathi applications", email: "helpdesk-sarathi@gov.in", phone: "+91-120-2459169" },
  { area: "Vehicle services", detail: "Registration, ownership transfer, fitness, permits, and Vahan applications", email: "helpdesk-vahan@gov.in", phone: "+91-120-4925505" },
  { area: "eChallan services", detail: "Online challan records, payment status, and technical help", email: "helpdesk-echallan@gov.in" },
];

const offices = [
  {
    name: "Ministry of Road Transport and Highways",
    address: "Transport Bhawan, 1 Parliament Street, New Delhi 110001",
    email: "wim.rth@nic.in",
    href: "https://morth.nic.in/contact-us",
  },
  {
    name: "National Highways Authority of India",
    address: "G 5 and 6, Sector 10, Dwarka, New Delhi 110075",
    email: "tis@nhai.org",
    phone: "+91-11-25074100",
    href: "https://www.tis.nhai.gov.in/contact.aspx",
  },
];

export default function ContactPage() {
  return <>
    <PageHeader
      eyebrow="Help"
      title="Contact and support"
      description="Use the official helpdesk for your service. If an application is delayed, create a grievance with the dates and reference number already included."
    />
    <div className="page-wrap section-space">
      <section aria-labelledby="service-help-heading">
        <h2 id="service-help-heading" className="text-2xl font-semibold">Service helpdesks</h2>
        <p className="mt-2 max-w-2xl text-ink-2">Choose the helpdesk that matches the service shown on your application or receipt.</p>
        <ul className="mt-5 grid items-stretch gap-4 md:grid-cols-3">
          {desks.map((desk) => <li key={desk.area} className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 shadow-1">
            <h3 className="font-semibold text-blue-90">{desk.area}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{desk.detail}</p>
            <div className="mt-auto space-y-1 pt-5 text-sm">
              <a href={`mailto:${desk.email}`} className="flex min-h-[46px] items-center gap-2 break-all font-semibold"><Mail className="size-4 shrink-0" aria-hidden="true" />{desk.email}</a>
              {desk.phone && <a href={`tel:${desk.phone.replaceAll(" ", "")}`} className="mono flex min-h-[46px] items-center gap-2 font-semibold"><PhoneCall className="size-4 shrink-0" aria-hidden="true" />{desk.phone}</a>}
            </div>
          </li>)}
        </ul>
      </section>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.35fr_.65fr]">
        <GrievanceForm />

        <aside className="space-y-4">
        <section className="rounded-lg border-2 border-red bg-red-10 p-5">
          <h2 className="font-semibold text-red">If someone is hurt, call first</h2>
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

          {offices.map((office) => <section key={office.name} className="rounded-lg border border-line bg-surface p-5 shadow-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-blue-90"><Building2 className="size-4" aria-hidden="true" />Official office</p>
            <h2 className="mt-2 font-semibold">{office.name}</h2>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-2"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{office.address}</p>
            <a href={`mailto:${office.email}`} className="mt-2 flex min-h-[46px] items-center gap-2 break-all text-sm font-semibold"><Mail className="size-4 shrink-0" aria-hidden="true" />{office.email}</a>
            {office.phone && <a href={`tel:${office.phone.replaceAll(" ", "")}`} className="mono flex min-h-[46px] items-center gap-2 text-sm font-semibold"><PhoneCall className="size-4 shrink-0" aria-hidden="true" />{office.phone}</a>}
            <a href={office.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-[46px] items-center gap-1.5 text-sm font-semibold">Open official contact page<ExternalLink className="size-3.5" aria-hidden="true" /></a>
          </section>)}

          <section className="rounded-lg border border-blue-10 bg-blue-05 p-5 text-sm text-ink-2">
            <h2 className="font-semibold text-blue-90">About this contact page</h2>
            <p className="mt-2 leading-relaxed">The helpdesk details and office addresses above link to official sources. This prototype does not send email or submit a complaint to a government system.</p>
            <Link href="/about/mocked" className="mt-3 inline-flex min-h-[46px] items-center font-semibold">See what is mocked</Link>
          </section>
        </aside>
      </div>
    </div>
  </>;
}
