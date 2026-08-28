import type { Metadata } from "next";
import { ContestFlow } from "@/components/challans/contest-flow";
export const metadata:Metadata={title:"Contest Challan",description:"Explain the case and receive a virtual court acknowledgement with hearing date."};
export default async function ContestPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{reason?:string}>}){const [{id},{reason}]=await Promise.all([params,searchParams]);return <div className="page-wrap section-space"><ContestFlow id={id} defaultReason={reason}/></div>}
