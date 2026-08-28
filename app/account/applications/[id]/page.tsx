import type { Metadata } from "next";
import { ApplicationThread } from "@/components/account/application-thread";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "Application Thread", description: "Application updates, service clock, and escalation drafting." };

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SignedOutGate
    title="This application belongs to an account"
    description="Application progress, officer action, and the escalation point are personal records."
  >
    <div className="page-wrap section-space"><ApplicationThread id={decodeURIComponent(id)} /></div>
  </SignedOutGate>;
}
