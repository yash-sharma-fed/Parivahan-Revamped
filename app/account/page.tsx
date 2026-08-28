import type { Metadata } from "next";
import { AccountDashboard } from "@/components/account/account-dashboard";
export const metadata:Metadata={title:"My Account",description:"Synthetic vehicle garage, documents, challans, and applications."};
export default function AccountPage(){return <AccountDashboard/>}
