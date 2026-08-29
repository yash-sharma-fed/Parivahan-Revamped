import type { Metadata } from "next";
import { DrivingApplication } from "@/components/licence/driving-application";
export const metadata:Metadata={title:"Apply for a Driving License",description:"A 4-step driving license application with deterministic pre-flight checks and slot booking."};
export default function DrivingApplyPage(){return <DrivingApplication/>}
