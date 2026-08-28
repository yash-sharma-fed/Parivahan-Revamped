import type { Metadata } from "next";
import { PaymentFlow } from "@/components/challans/payment-flow";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "Pay Challan", description: "Choose a simulated payment method and receive a downloadable receipt." };

export default async function PayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SignedOutGate
    title="Sign in before paying"
    description="A payment has to be recorded against a citizen so the receipt and the cleared transfer check belong to someone."
  >
    <div className="page-wrap section-space"><PaymentFlow id={id} /></div>
  </SignedOutGate>;
}
