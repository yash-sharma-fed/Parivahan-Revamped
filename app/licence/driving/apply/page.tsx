import type { Metadata } from "next";
import { DrivingApplication } from "@/components/licence/driving-application";
export const metadata:Metadata={title:"Apply for a Driving Licence",description:"A 4-step driving licence application with deterministic pre-flight checks and slot booking."};
export default function DrivingApplyPage(){return <DrivingApplication/>}
