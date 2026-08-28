import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { ModeTag } from "./mode-tag";
import type { DeliveryMode } from "@/lib/services";

export function ServiceCard({title,description,href,icon:Icon,mode,fee,duration}:{title:string;description:string;href:string;icon:LucideIcon;mode:DeliveryMode;fee:string;duration:string}){return <Link href={href} className="flex min-h-[235px] flex-col rounded border border-line bg-surface p-5 text-ink no-underline shadow-1 hover:border-blue-60 hover:shadow-2"><div className="flex items-start justify-between gap-3"><span className="grid size-11 place-items-center rounded bg-blue-10 text-blue-70"><Icon className="size-5" strokeWidth={1.75} aria-hidden="true" /></span><ModeTag mode={mode}/></div><h2 className="mt-4 text-lg font-semibold">{title}</h2><p className="mt-2 text-sm text-ink-2">{description}</p><div className="mt-auto flex items-end justify-between gap-4 border-t border-line-2 pt-4"><span className="mono text-xs text-ink-3">{fee} · {duration}</span><ArrowRight className="size-5 text-blue-70" strokeWidth={1.75} aria-hidden="true" /></div></Link>}
