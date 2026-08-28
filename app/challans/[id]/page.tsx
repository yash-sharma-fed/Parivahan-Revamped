import type { Metadata } from "next";
import { ChallanDetail } from "@/components/challans/challan-detail";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "Challan Detail", description: "Evidence, offence details, and 4 resolution paths." };

export default async function ChallanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SignedOutGate
    title="This challan belongs to an account"
    description="Camera evidence and resolution options are tied to a registered vehicle owner."
  >
    <div className="page-wrap section-space"><ChallanDetail id={id} /></div>
  </SignedOutGate>;
}
