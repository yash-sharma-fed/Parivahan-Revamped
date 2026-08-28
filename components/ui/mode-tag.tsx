import { Check, Eye, MapPin } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { modeLabel, type DeliveryMode } from "@/lib/services";

const styles: Record<DeliveryMode, string> = { contactless: "bg-green-10 text-green", faceless: "bg-blue-10 text-blue-70", visit: "bg-amber-10 text-amber" };
export function ModeTag({ mode }: { mode: DeliveryMode }) {
  const Icon = mode === "contactless" ? Check : mode === "faceless" ? Eye : MapPin;
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", styles[mode])}><Icon className="size-3.5" strokeWidth={1.75} aria-hidden="true" />{modeLabel[mode]}</span>;
}
