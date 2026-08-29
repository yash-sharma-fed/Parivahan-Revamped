import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceDirectory } from "@/components/services/service-directory";

export const metadata: Metadata = {
  title: "License Services",
  description: "Apply for, renew, replace, and manage driving licenses, with fees and timelines from your state's rule pack.",
};

export default function LicencePage() {
  return <>
    <PageHeader
      eyebrow="Sarathi"
      title="License Services"
      description="Apply for a learner's or driving license, renew or replace one, and update your details. Fees and lead times follow the state selected in the header."
    />
    <div className="page-wrap section-space">
      <ServiceDirectory scope="licence" />
    </div>
  </>;
}
