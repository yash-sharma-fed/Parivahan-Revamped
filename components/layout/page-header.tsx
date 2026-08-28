import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHeader({eyebrow,title,description,tone="blue",children}:{eyebrow:string;title:string;description:string;tone?:"blue"|"green"|"dark";children?:React.ReactNode}){
  const background=tone==="green"?"bg-[#07422C]":tone==="dark"?"bg-[#111827]":"bg-gradient-to-br from-blue-90 to-blue-70";
  return <header className={`${background} text-white`}><div className="page-wrap py-8 sm:py-10"><nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1 text-xs text-white/75"><Link href="/" className="text-white/80">Home</Link><ChevronRight className="size-3.5" aria-hidden="true" /><span aria-current="page">{eyebrow}</span></nav><div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div><span className="eyebrow text-white/75">{eyebrow}</span><h1 className="mt-2 max-w-3xl text-balance text-3xl font-bold sm:text-4xl">{title}</h1><p className="mt-3 max-w-3xl text-pretty text-white/80">{description}</p></div>{children&&<div className="shrink-0">{children}</div>}</div></div></header>;
}
