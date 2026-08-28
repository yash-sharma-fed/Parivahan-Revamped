import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceDirectory } from "@/components/services/service-directory";
import { liveCount, newCount, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "All Transport Services",
  description: "Every licence, vehicle, compliance, and support service, grouped by what you are trying to do.",
};

export default function ServicesPage() {
  return <>
    <PageHeader
      eyebrow="Service Directory"
      title="Every Service, Grouped by What You Need"
      description={`${services.length} services in one place. ${liveCount} have a working journey in this prototype and ${newCount} do not exist on the live portal at all.`}
    />
    <div className="page-wrap section-space"><ServiceDirectory /></div>
  </>;
}
