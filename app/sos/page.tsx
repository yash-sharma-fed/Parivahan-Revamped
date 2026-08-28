import type { Metadata } from "next";
import { GoldenHour } from "@/components/sos/golden-hour";
export const metadata:Metadata={title:"Golden Hour",description:"Offline emergency identity, 112 call support, PM-RAHAT, designated hospital, Rah-Veer, and insurer drafts."};
export default function SosPage(){return <GoldenHour/>}
