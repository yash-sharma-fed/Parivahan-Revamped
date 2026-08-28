import type { Metadata } from "next";
import { AccountDashboard } from "@/components/account/account-dashboard";
import { SignedOutGate } from "@/components/auth/signed-out-gate";

export const metadata: Metadata = { title: "My Account", description: "Synthetic vehicle garage, documents, challans, and applications." };

export default function AccountPage() {
  return <SignedOutGate
    title="Your garage is behind sign-in"
    description="This page shows one citizen's vehicle, documents, and renewals. It only makes sense once we know whose record to open."
  >
    <AccountDashboard />
  </SignedOutGate>;
}
