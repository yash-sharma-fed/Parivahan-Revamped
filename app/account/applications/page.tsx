import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ApplicationsList } from "@/components/account/applications-list";
export const metadata:Metadata={title:"Application Threads",description:"Application states, updates, service clocks, and escalation points."};
export default function ApplicationsPage(){return <><PageHeader eyebrow="Application Threads" title="Each Service as One Continuous Thread" description="See what changed, who acts next, and when the service commitment allows escalation."/><div className="page-wrap section-space"><ApplicationsList/></div></>}
