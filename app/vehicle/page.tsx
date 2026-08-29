import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceDirectory } from "@/components/services/service-directory";

export const metadata: Metadata = {
  title: "Vehicle Services",
  description: "Check a vehicle, update its registration, transfer ownership, and manage vehicle documents.",
};

export default function VehiclePage() {
  return <>
    <PageHeader
      eyebrow="Vahan"
      title="Vehicle services"
      description="Check a vehicle, update its registration, transfer ownership, manage permits, and keep documents in one place."
      tone="green"
    />
    <div className="page-wrap section-space">
      <ServiceDirectory scope="vehicle" />
    </div>
  </>;
}
