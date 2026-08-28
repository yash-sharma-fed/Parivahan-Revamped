import type { Metadata } from "next";
import { ChallanDetail } from "@/components/challans/challan-detail";
export const metadata:Metadata={title:"Challan Detail",description:"Evidence, offence details, and 4 resolution paths."};
export default async function ChallanDetailPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <div className="page-wrap section-space"><ChallanDetail id={id}/></div>}
