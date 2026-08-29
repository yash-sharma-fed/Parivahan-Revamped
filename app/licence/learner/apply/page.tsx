import type { Metadata } from "next";
import { LearnerApplication } from "@/components/licence/learner-application";
export const metadata:Metadata={title:"Apply for a Learner’s License",description:"A 6-step accessible learner’s license application."};
export default function LearnerApplyPage(){return <LearnerApplication/>}
