import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ReadinessCheck } from "@/components/documents/readiness-check";
import { SignedOutGate } from "@/components/auth/signed-out-gate";
import type { ServiceKey } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Document Readiness Check",
  description: "Check your documents against a service before paying a fee or booking a slot.",
};

const VALID: ServiceKey[] = ["learner-licence", "driving-licence", "licence-renewal", "vehicle-transfer"];

export default async function DocumentCheckPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const initial = VALID.find((key) => key === service) ?? "learner-licence";
  return <SignedOutGate
    title="Sign in to check your documents"
    description="The check reads your own documents from DigiLocker with consent, so it needs to know whose records to read."
  >
    <PageHeader
      eyebrow="Document Readiness Check"
      title="Find Out Before You Pay, Not at the Counter"
      description="We run the same cross-checks a verifying officer runs, so a spelling mismatch does not cost you a second visit."
    />
    <div className="page-wrap section-space"><ReadinessCheck initialService={initial} /></div>
  </SignedOutGate>;
}
