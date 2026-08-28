import type { Metadata } from "next";
import { LearnerApplication } from "@/components/licence/learner-application";
export const metadata:Metadata={title:"Apply for a Learner’s Licence",description:"A 6-step accessible learner’s licence application."};
export default function LearnerApplyPage(){return <LearnerApplication/>}
