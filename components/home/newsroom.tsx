import Link from "next/link";
import { ArrowUpRight, Megaphone } from "lucide-react";

type Notice = { id: string; kind: "rule" | "scheme" | "advisory"; date: string; title: string; body: string; href: string; source: string };

/**
 * What changed recently, and what it means for a citizen. The live portal buries
 * notifications in a scrolling box of PDF links; each entry here says why it matters.
 */
const notices: Notice[] = [
  {
    id: "rahat", kind: "scheme", date: "2026-02-15",
    title: "PM-RAHAT cashless treatment goes live nationwide",
    body: "Anyone injured on an Indian road can receive cashless treatment up to ₹1.5 lakh for 7 days at a designated or AB PM-JAY hospital.",
    href: "https://morth.gov.in/", source: "MoRTH",
  },
  {
    id: "rahveer", kind: "scheme", date: "2025-10-03",
    title: "Rah-Veer scheme rewards bystanders who help",
    body: "A ₹25,000 reward for saving a life within the golden hour, with Good Samaritan protection under the Motor Vehicles (Amendment) Act.",
    href: "https://morth.gov.in/", source: "MoRTH",
  },
  {
    id: "ganga", kind: "advisory", date: "2026-04-29",
    title: "Ganga Expressway opens across Uttar Pradesh",
    body: "1,049 km linking Meerut to Prayagraj, the longest expressway in the state.",
    href: "https://morth.gov.in/", source: "MoRTH",
  },
  {
    id: "hsrp", kind: "rule", date: "2026-01-20",
    title: "High security registration plates required on older vehicles",
    body: "Several states now require HSRP retrofitting on vehicles registered before the mandate, with deadlines set state by state.",
    href: "https://parivahan.gov.in/", source: "Parivahan Sewa",
  },
];

const KIND: Record<Notice["kind"], { label: string; chip: string }> = {
  rule: { label: "Rule change", chip: "bg-amber-10 text-amber" },
  scheme: { label: "New scheme", chip: "bg-green-10 text-green" },
  advisory: { label: "Advisory", chip: "bg-blue-10 text-blue-70" },
};

export function Newsroom() {
  return <section className="page-wrap section-space">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="eyebrow flex items-center gap-2 text-blue-70"><Megaphone className="size-4" aria-hidden="true" />Newsroom</span>
        <h2 className="mt-2 text-balance text-2xl font-bold">What changed, and what it means for you</h2>
        <p className="mt-2 max-w-2xl text-ink-2">Rule changes and new schemes, each with the practical consequence rather than a link to a PDF.</p>
      </div>
      <Link href="/services" className="font-semibold">Browse all services</Link>
    </div>

    <ul className="mt-6 grid gap-4 md:grid-cols-2">
      {notices.map((notice) => <li key={notice.id}>
        <a href={notice.href} target="_blank" rel="noreferrer noopener" className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-2 motion-reduce:transform-none">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${KIND[notice.kind].chip}`}>{KIND[notice.kind].label}</span>
            <time className="mono text-xs text-ink-3" dateTime={notice.date}>
              {new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${notice.date}T00:00:00.000Z`))}
            </time>
          </div>
          <h3 className="mt-3 font-semibold">{notice.title}</h3>
          <p className="mt-1.5 text-sm text-ink-2">{notice.body}</p>
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-70">
            {notice.source}<ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </a>
      </li>)}
    </ul>
  </section>;
}
