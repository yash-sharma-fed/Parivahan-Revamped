import type { Metadata } from "next";
import { Suspense } from "react";
import { ServiceDirectory } from "@/components/services/service-directory";
export const metadata:Metadata={title:"All Transport Services",description:"Filter licence, vehicle, challan, PUC, and support services by delivery mode."};
export default function ServicesPage(){return <div className="page-wrap section-space"><span className="eyebrow text-blue-70">Service Directory</span><h1 className="mt-2 text-balance text-3xl font-bold">All Services, Grouped by What You Need</h1><p className="mt-3 max-w-3xl text-pretty text-ink-2">Fees use the encoded state pack where available. Karnataka, Delhi, and Maharashtra are encoded. Other states show a visible generic-guidance notice.</p><div className="mt-8"><Suspense fallback={<p aria-live="polite">Loading services…</p>}><ServiceDirectory /></Suspense></div></div>}
