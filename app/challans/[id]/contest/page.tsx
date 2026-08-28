import type { Metadata } from "next";
import { ContestFlow } from "@/components/challans/contest-flow";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "Contest Challan", description: "Explain the case and receive a virtual court acknowledgement with hearing date." };

export default async function ContestPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ reason?: string }> }) {
  const [{ id }, { reason }] = await Promise.all([params, searchParams]);
  return <SignedOutGate
    title="Sign in to contest this challan"
    description="A virtual court acknowledgement names the person contesting, so it needs an account."
  >
    <div className="page-wrap section-space"><ContestFlow id={id} defaultReason={reason} /></div>
  </SignedOutGate>;
}
