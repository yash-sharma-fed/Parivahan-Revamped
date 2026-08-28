import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { TransferFlow } from "@/components/vehicle/transfer-flow";
export const metadata:Metadata={title:"Transfer Vehicle Ownership",description:"A 4-step, 2-party transfer with pre-purchase checks and a dated handover receipt."};
export default function TransferPage(){return <><PageHeader eyebrow="Ownership Transfer" title="Check the Vehicle Before Money Changes Hands" description="Surface challans, finance, PUC, digital-record, and interstate NOC blockers before starting the 2-party transfer." tone="green"/><TransferFlow/></>}
