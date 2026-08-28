import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StateFeePanel } from "@/components/licence/state-fee-panel";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Learner’s Licence", description: "Eligibility, documents, fees, and online test for a learner’s licence." };

const checklist = [
  "You are at least 18 for a geared motorcycle or car.",
  "Aadhaar e-KYC can make the application contactless in supported cases.",
  "Keep an address document and a signature image ready.",
  "The learner test has 10 questions, 10 minutes, and 2 retries.",
];

export default function LearnerOverview() {
  return <>
    <PageHeader
      eyebrow="Learner’s Licence"
      title="Apply and Take the Test Online"
      description="The full journey takes about 30 to 45 minutes. Passing 6 of 10 questions issues a digital learner’s licence in this prototype."
    >
      <Link href="/licence/learner/apply" className={buttonVariants({ variant: "hero", size: "lg" })}>
        Start Application<ArrowRight className="size-5" aria-hidden="true" />
      </Link>
    </PageHeader>
    <div className="page-wrap section-space grid gap-6 lg:grid-cols-[1.4fr_.6fr]">
      <div className="space-y-6">
        <div className="rounded border border-line bg-surface p-6 shadow-1">
          <h2 className="text-2xl font-bold">Before You Start</h2>
          <ul className="mt-5 space-y-4">
            {checklist.map((item) => <li key={item} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green-10 text-green"><Check className="size-4" aria-hidden="true" /></span>
              {item}
            </li>)}
          </ul>
        </div>
        <div className="rounded border-2 border-blue-70 bg-blue-05 p-6">
          <h2 className="text-lg font-bold">Not sure your documents will pass?</h2>
          <p className="mt-2 text-sm text-ink-2">
            Run the readiness check first. It reads your documents from DigiLocker and flags a name or
            address mismatch before you pay a fee or book a slot.
          </p>
          <Link href="/documents/check?service=learner-licence" className={`${buttonVariants({ variant: "primary", size: "sm" })} mt-4`}>
            Check my documents<ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <StateFeePanel
        title="Learner’s licence, 1 vehicle class"
        lines={[{ label: "Licence issue", key: "learnerLicenceIssue" }, { label: "Online test", key: "learnerTest" }]}
        note="Digital issue is immediate after passing in this prototype."
      />
    </div>
  </>;
}
