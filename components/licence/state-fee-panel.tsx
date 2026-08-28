"use client";

import { AlertTriangle, Clock3, IndianRupee } from "lucide-react";
import { useLocale } from "@/components/locale/locale-provider";
import { getStatePack } from "@/lib/rules/packs";
import { rupees } from "@/lib/personas";

type FeeKey = keyof ReturnType<typeof getStatePack>["fees"];
type Line = { label: string; key: FeeKey };

/**
 * Fees for whichever state the citizen has selected, read from that state's rule pack
 * rather than hardcoded. Showing one state's fee while the header says another is exactly
 * the kind of quiet wrongness that makes people distrust a portal.
 */
export function StateFeePanel({ title, lines, note }: { title: string; lines: Line[]; note?: string }) {
  const { region } = useLocale();
  const pack = getStatePack(region.code);
  const total = lines.reduce((sum, line) => sum + (pack.fees[line.key] ?? 0), 0);

  return <aside className="rounded border border-line bg-blue-05 p-6">
    <h2 className="text-lg font-bold">{pack.stateName} fee</h2>
    <p className="mt-1 text-xs text-ink-2">{title}</p>
    <div className="mono mt-5 space-y-3 text-sm">
      {lines.map((line) => <p key={line.key} className="flex justify-between gap-4">
        <span>{line.label}</span><b>{rupees.format(pack.fees[line.key] ?? 0)}</b>
      </p>)}
      <p className="flex justify-between gap-4 border-t border-line pt-3 text-base">
        <span>Total</span><b>{rupees.format(total)}</b>
      </p>
    </div>

    {pack.coverage === "generic" && <p className="mt-5 flex gap-2 rounded border border-amber bg-amber-10 p-3 text-sm">
      <AlertTriangle className="size-5 shrink-0 text-amber" aria-hidden="true" />
      <span className="text-ink-2">{region.name} is not encoded in this prototype, so central guidance is shown. Confirm the state charge before paying.</span>
    </p>}

    {note && <p className="mt-5 flex gap-2 text-sm text-ink-2"><Clock3 className="size-5 shrink-0" aria-hidden="true" />{note}</p>}
    <p className="mt-3 flex gap-2 text-sm text-ink-2"><IndianRupee className="size-5 shrink-0" aria-hidden="true" />Payment is simulated and no money moves.</p>
  </aside>;
}
