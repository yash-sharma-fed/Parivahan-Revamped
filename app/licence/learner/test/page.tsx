import type { Metadata } from "next";
import { LearnerTest } from "@/components/licence/learner-test";
export const metadata:Metadata={title:"Learner’s Test",description:"A 10-question, 10-minute learner test with 2 retries and digital issue after passing."};
export default function LearnerTestPage(){return <LearnerTest/>}
