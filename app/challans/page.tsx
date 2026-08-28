import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ChallanInbox } from "@/components/challans/challan-inbox";
export const metadata:Metadata={title:"Challan Inbox",description:"Review synthetic challan evidence and choose a resolution by consequence."};
export default function ChallansPage(){return <><PageHeader eyebrow="Challan Inbox" title="Review the Evidence Before You Resolve It" description="A paid challan clears the synthetic vehicle for transfer. Uncertain camera evidence is marked before you choose an action."/><div className="page-wrap section-space"><ChallanInbox/></div></>}
