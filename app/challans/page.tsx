import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ChallanInbox } from "@/components/challans/challan-inbox";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "Challan Inbox", description: "Review synthetic challan evidence and choose a resolution by consequence." };

export default function ChallansPage() {
  return <SignedOutGate
    title="Your challan inbox is behind sign-in"
    description="An inbox lists every challan against one citizen's vehicles. Anyone can still look up a single vehicle without an account."
  >
    <PageHeader eyebrow="Challan Inbox" title="Review the Evidence Before You Resolve It" description="Resolving a challan clears the synthetic vehicle for transfer. Uncertain camera evidence is marked before you choose an action." />
    <div className="page-wrap section-space"><ChallanInbox /></div>
  </SignedOutGate>;
}
