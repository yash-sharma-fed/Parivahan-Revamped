import type { Metadata } from "next";
import { ApplicationThread } from "@/components/account/application-thread";
export const metadata:Metadata={title:"Application Thread",description:"Application updates, service clock, and escalation drafting."};
export default async function ApplicationPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <div className="page-wrap section-space"><ApplicationThread id={decodeURIComponent(id)}/></div>}
