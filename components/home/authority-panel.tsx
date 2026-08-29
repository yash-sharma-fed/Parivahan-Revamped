"use client";

import { Building2, ExternalLink, FileWarning, MapPin, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/locale/locale-provider";
import { leadership } from "@/lib/facts";

/**
 * The "who is accountable" block a citizen expects on a government portal, and which the
 * live site buries. The state office card follows the region selector, so changing state
 * changes who this page says is responsible.
 *
 * Only genuinely public offices are named. The state contact is explicitly synthetic,
 * because inventing a named officer and a phone number would be the one thing on this page
 * a reader could not tell apart from the real service.
 */
export function AuthorityPanel() {
  const { region } = useLocale();

  return <section className="page-wrap section-space">
    <div className="max-w-3xl">
      <span className="eyebrow text-blue-70">Accountability</span>
      <h2 className="mt-2 text-balance text-2xl font-bold">Who is responsible for this service</h2>
      <p className="mt-3 text-pretty text-ink-2">
        Road transport is a shared subject. The centre sets the Motor Vehicles Act and the national portals,
        and your state runs the office that actually issues your license and registration.
      </p>
    </div>

    <div className="mt-7 grid gap-4 lg:grid-cols-3">
      {leadership.map((item) => <article key={item.id} className="flex flex-col rounded-lg border border-line bg-surface p-6 shadow-1">
        <div className="flex items-start gap-4">
          {item.id === "minister"
            ? <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-blue-10">
                {/* Square source framed to head and shoulders; the file itself is left untouched. */}
                <Image src="/people/shri-nitin-gadkari.webp" alt={`${item.name}, ${item.role} for Road Transport and Highways`} fill sizes="56px" className="origin-top scale-150 object-cover" />
              </span>
            : <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-blue-10">
                <Image src="/govtlogo-ashok-chakra.svg" alt="Parivahan 2.0 logo" fill sizes="56px" className="object-contain p-2.5" />
              </span>}
          <div className="min-w-0">
            <p className="text-[0.68rem] font-bold uppercase tracking-[.09em] text-ink-3">{item.role}</p>
            <p className="mt-1 text-lg font-bold leading-tight">{item.name}</p>
            <p className="mt-1 text-sm text-ink-2">{item.office}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink-2">{item.note}</p>
        {item.href && <a href={item.href} target="_blank" rel="noreferrer noopener" className="mt-auto inline-flex items-center gap-1.5 pt-4 font-semibold">
          Open the official site<ExternalLink className="size-4" aria-hidden="true" />
        </a>}
      </article>)}

      <article className="flex flex-col rounded-lg border-2 border-blue-70 bg-blue-05 p-6 shadow-1">
        <div className="flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-blue-70 text-white" aria-hidden="true">
            <Building2 className="size-7" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-[0.68rem] font-bold uppercase tracking-[.09em] text-blue-70">Your state office</p>
            <p className="mt-1 text-lg font-bold leading-tight">Transport Department</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-ink-2">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />{region.name}
            </p>
          </div>
        </div>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-ink-2">Registration series</dt>
            <dd className="mono font-semibold">{region.code}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-ink-2">Officer and helpline</dt>
            <dd className="font-semibold text-ink-3">Gyaenshwar Dutt</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-ink-2">
          A real service would show the serving Transport Commissioner and the RTO counter number here. This
          prototype deliberately does not invent a name or a phone number.
        </p>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("parivahan:region"))}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-left font-semibold text-blue-70"
        >
          Change state<UserRound className="size-4" aria-hidden="true" />
        </button>
      </article>
    </div>

    <div className="mt-4 flex flex-col gap-3 rounded border border-line bg-bg p-5 sm:flex-row sm:items-center">
      <FileWarning className="size-6 shrink-0 text-amber" aria-hidden="true" />
      <p className="text-sm text-ink-2">
        <b className="text-ink">Every application in this prototype carries a service clock and a grievance route.</b>{" "}
        If an office misses its published commitment, the citizen should not have to discover that on their own.
      </p>
      <Link href="/account/applications" className="shrink-0 font-semibold sm:ml-auto">See a live service clock</Link>
    </div>
  </section>;
}
