import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronLeft, FileText, Info, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ModeTag } from "@/components/ui/mode-tag";
import { buttonVariants } from "@/components/ui/button";
import { getService, groupLabel, modeLabel, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const service = getService(id);
  return service
    ? { title: service.title, description: service.description }
    : { title: "Service not found" };
}

const MODE_EXPLAINER = {
  contactless: "The whole service completes online through electronic identity checks. No officer visit is needed.",
  faceless: "You apply online and an officer reviews the record without meeting you.",
  visit: "A physical test, inspection, or reading is required, so the visit cannot be removed.",
};

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = getService(id);
  if (!service) notFound();

  const related = services.filter((item) => item.group === service.group && item.id !== service.id).slice(0, 4);

  return <>
    <PageHeader eyebrow={groupLabel[service.group]} title={service.title} description={service.description}>
      {service.href
        ? <Link href={service.href} className={buttonVariants({ variant: "hero", size: "lg" })}>
            Start this service<ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        : <span className="inline-flex min-h-14 items-center rounded-sm border border-white/40 bg-white/10 px-5 font-semibold text-white">
            Reference only in this prototype
          </span>}
    </PageHeader>

    <div className="page-wrap section-space grid gap-6 lg:grid-cols-[1.5fr_.5fr]">
      <div className="space-y-6">
        {service.origin === "new" && <div className="flex gap-3 rounded-lg border-2 border-saffron bg-saffron-10 p-5">
          <Sparkles className="size-6 shrink-0 text-saffron" aria-hidden="true" />
          <p className="text-sm text-ink-2">
            <b className="text-ink">This service does not exist on the live portal.</b> It was added in this
            redesign to close a gap citizens routinely hit.
          </p>
        </div>}

        <section className="rounded-lg border border-line bg-surface p-6 shadow-1">
          <h2 className="text-xl font-bold">How it is delivered</h2>
          <div className="mt-3 flex items-center gap-3"><ModeTag mode={service.mode} /><span className="font-semibold">{modeLabel[service.mode]}</span></div>
          <p className="mt-2 text-ink-2">{MODE_EXPLAINER[service.mode]}</p>
        </section>

        {service.steps && <section className="rounded-lg border border-line bg-surface p-6 shadow-1">
          <h2 className="text-xl font-bold">What happens, in order</h2>
          <ol className="mt-4 space-y-3">
            {service.steps.map((step, index) => <li key={step} className="flex gap-3">
              <span className="mono grid size-7 shrink-0 place-items-center rounded-full bg-blue-10 text-sm font-semibold text-blue-70">{index + 1}</span>
              <span>{step}</span>
            </li>)}
          </ol>
        </section>}

        {service.gotcha && <section className="flex gap-3 rounded-lg border border-amber bg-amber-10 p-5">
          <Info className="size-6 shrink-0 text-amber" aria-hidden="true" />
          <div>
            <h2 className="font-bold text-amber">The part people miss</h2>
            <p className="mt-1 text-sm text-ink-2">{service.gotcha}</p>
          </div>
        </section>}

        {service.status === "listed" && <section className="rounded-lg border border-line bg-bg p-5">
          <h2 className="font-semibold">Not built in this prototype</h2>
          <p className="mt-1 text-sm text-ink-2">
            The fee, delivery mode, and forms above are real. The journey itself is not implemented here,
            and this page says so rather than linking you to a dead end.
          </p>
          <Link href="/services" className="mt-3 inline-flex items-center gap-1.5 font-semibold">
            <ChevronLeft className="size-4" aria-hidden="true" />Back to all services
          </Link>
        </section>}
      </div>

      <aside className="space-y-4">
        <div className="rounded-lg border border-line bg-blue-05 p-5">
          <dl className="space-y-3 text-sm">
            <div><dt className="text-ink-2">Typical fee</dt><dd className="mono mt-0.5 text-lg font-bold">{service.fee}</dd></div>
            <div><dt className="text-ink-2">Typical duration</dt><dd className="mono mt-0.5 text-lg font-bold">{service.duration}</dd></div>
          </dl>
          <p className="mt-4 border-t border-blue-10 pt-3 text-xs text-ink-2">Fees vary by state and vehicle class. Confirm before paying.</p>
        </div>

        {service.forms && <div className="rounded-lg border border-line bg-surface p-5">
          <h2 className="flex items-center gap-2 font-semibold"><FileText className="size-4 text-blue-70" aria-hidden="true" />Forms involved</h2>
          <ul className="mono mt-3 space-y-1.5 text-sm text-ink-2">
            {service.forms.map((form) => <li key={form}>{form}</li>)}
          </ul>
        </div>}

        <div className="rounded-lg border border-line bg-surface p-5">
          <h2 className="font-semibold">Related services</h2>
          <ul className="mt-3 space-y-1">
            {related.map((item) => <li key={item.id}>
              <Link href={`/services/${item.id}`} className="flex min-h-[42px] items-center justify-between gap-2 text-sm">
                {item.title}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>)}
          </ul>
        </div>
      </aside>
    </div>
  </>;
}
