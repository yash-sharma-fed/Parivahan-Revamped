"use client";

import Link from "next/link";
import { Check, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ModeTag } from "@/components/ui/mode-tag";
import { groupBlurb, groupLabel, services, type DeliveryMode, type ServiceGroup, type ServiceItem } from "@/lib/services";
import { cn } from "@/lib/utils/cn";

const GROUPS: ServiceGroup[] = ["licence", "vehicle", "compliance", "support"];
const MODES: DeliveryMode[] = ["contactless", "faceless", "visit"];

function normalise(value: string) {
  return value.toLocaleLowerCase("en-IN").trim();
}

function matches(service: ServiceItem, needle: string) {
  if (!needle) return true;
  return [service.title, service.description, service.gotcha ?? "", ...(service.forms ?? [])]
    .some((field) => normalise(field).includes(needle));
}

/**
 * The full catalogue. The live portal scatters these across menus that assume you already
 * know whether your problem belongs to Sarathi or Vahan; here they are grouped by what the
 * citizen is trying to do, filterable by how much of it can be done without a visit, and
 * every entry says plainly whether it is built in this prototype.
 */
export function ServiceDirectory({ scope }: { scope?: ServiceGroup }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<ServiceGroup | "all">("all");
  const [mode, setMode] = useState<DeliveryMode | "all">("all");
  const [liveOnly, setLiveOnly] = useState(false);

  const available = useMemo(() => scope ? services.filter((service) => service.group === scope) : services, [scope]);
  const needle = normalise(query);
  const filtered = useMemo(() => available.filter((service) =>
    matches(service, needle) &&
    (group === "all" || service.group === group) &&
    (mode === "all" || service.mode === mode) &&
    (!liveOnly || service.status === "live"),
  ), [available, needle, group, mode, liveOnly]);

  const byGroup = (scope ? [scope] : GROUPS)
    .map((key) => ({ key, items: filtered.filter((service) => service.group === key) }))
    .filter((section) => section.items.length > 0);

  const active = group !== "all" || mode !== "all" || liveOnly || query.length > 0;

  return <div>
    <div className="rounded-lg border border-line bg-surface p-5 shadow-1">
      <label htmlFor="service-search" className="text-sm font-semibold">{scope ? `Search ${groupLabel[scope].toLocaleLowerCase("en-IN")}` : "Search every service"}</label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-3" aria-hidden="true" />
        <input
          id="service-search" value={query} onChange={(event) => setQuery(event.target.value)}
          className="field" style={{ paddingLeft: "2.6rem" }}
          placeholder="Try NOC, Form 35, hypothecation, scrapping…" autoComplete="off"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        {!scope && <Filter label="Area">
          <Chip active={group === "all"} onClick={() => setGroup("all")}>All</Chip>
          {GROUPS.map((key) => <Chip key={key} active={group === key} onClick={() => setGroup(key)}>{groupLabel[key]}</Chip>)}
        </Filter>}
        <Filter label="How it is delivered">
          <Chip active={mode === "all"} onClick={() => setMode("all")}>Any</Chip>
          {MODES.map((key) => <Chip key={key} active={mode === key} onClick={() => setMode(key)}><ModeTag mode={key} /></Chip>)}
        </Filter>
        <Filter label="In this prototype">
          <Chip active={liveOnly} onClick={() => setLiveOnly((value) => !value)}>
            <Check className={cn("size-4", liveOnly ? "opacity-100" : "opacity-30")} aria-hidden="true" />Working journeys only
          </Chip>
        </Filter>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm text-ink-2">
        <span>Showing <b className="text-ink">{filtered.length}</b> of {available.length} services.</span>
        {active && <button onClick={() => { setQuery(""); setGroup("all"); setMode("all"); setLiveOnly(false); }} className="inline-flex items-center gap-1 font-semibold text-blue-70">
          <X className="size-4" aria-hidden="true" />Clear filters
        </button>}
      </p>
    </div>

    {filtered.length === 0 && <p className="mt-8 rounded-lg border border-line bg-surface p-10 text-center text-ink-2">
      Nothing matches that. Try a form number like <b>Form 28</b>, or clear the filters.
    </p>}

    <div className="mt-8 space-y-12">
      {byGroup.map((section) => <section key={section.key}>
        <h2 className="text-2xl font-bold">{groupLabel[section.key]}</h2>
        <p className="mt-1 max-w-2xl text-ink-2">{groupBlurb[section.key]}</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {section.items.map((service) => <li key={service.id}>
            <Link
              href={`/services/${service.id}`}
              className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-2 motion-reduce:transform-none"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={cn("grid size-11 shrink-0 place-items-center rounded", service.status === "live" ? "bg-blue-10 text-blue-70" : "bg-line-2 text-ink-3")}>
                  <service.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {service.origin === "new" && <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wide text-white">
                    <Sparkles className="size-3" aria-hidden="true" />New
                  </span>}
                  <ModeTag mode={service.mode} />
                </div>
              </div>
              <h3 className="mt-4 font-semibold">{service.title}</h3>
              <p className="mt-1.5 text-sm text-ink-2">{service.description}</p>
              <div className="mono mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line-2 pt-4 text-xs text-ink-3">
                <span><b className="text-ink">{service.fee}</b></span>
                <span>{service.duration}</span>
                <span className={cn("ml-auto font-semibold", service.status === "live" ? "text-green" : "text-ink-3")}>
                  {service.status === "live" ? "Try it" : "Reference"}
                </span>
              </div>
            </Link>
          </li>)}
        </ul>
      </section>)}
    </div>

    <p className="mt-12 rounded-lg border border-line bg-bg p-5 text-sm text-ink-2">
      <b className="text-ink">Reference</b> entries carry the real fee, delivery mode, and statutory forms, but stop at the
      explanation. A prototype that pretended to run all {available.length} journeys would be lying about the {available.filter((service) => service.status === "live").length} it
      genuinely does.
      <Link href="/about/mocked" className="ml-1 font-semibold">See exactly what is mocked</Link>.
    </p>
  </div>;
}

function Filter({ label, children }: { label: string; children: React.ReactNode }) {
  return <fieldset className="min-w-0">
    <legend className="text-[0.66rem] font-bold uppercase tracking-[.09em] text-ink-3">{label}</legend>
    <div className="mt-1.5 flex flex-wrap gap-1.5">{children}</div>
  </fieldset>;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button
    onClick={onClick}
    aria-pressed={active}
    className={cn(
      "inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3 text-sm font-medium",
      active ? "border-blue-70 bg-blue-70 text-white" : "border-line bg-surface text-ink hover:border-blue-60",
    )}
  >{children}</button>;
}
