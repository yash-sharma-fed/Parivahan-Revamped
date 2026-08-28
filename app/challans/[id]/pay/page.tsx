import type { Metadata } from "next";
import { PaymentFlow } from "@/components/challans/payment-flow";
export const metadata:Metadata={title:"Pay Challan",description:"Choose a simulated payment method and receive a downloadable receipt."};
export default async function PayPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <div className="page-wrap section-space"><PaymentFlow id={id}/></div>}
