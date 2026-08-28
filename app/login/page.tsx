import type { Metadata } from "next";
import { DemoSignIn } from "@/components/auth/demo-sign-in";
import { LoginFlow } from "@/components/auth/login-flow";

export const metadata: Metadata = { title: "Sign In", description: "Sign in with a mobile OTP, DigiLocker consent, or 2-factor paper recovery." };

export default function LoginPage() {
  return <div className="page-wrap space-y-8 py-10 sm:py-14">
    <DemoSignIn />
    <div className="mx-auto flex w-full max-w-md items-center gap-3 text-xs font-semibold uppercase tracking-[.1em] text-ink-3">
      <span className="h-px flex-1 bg-line" />Or use the full journey<span className="h-px flex-1 bg-line" />
    </div>
    <LoginFlow />
  </div>;
}
