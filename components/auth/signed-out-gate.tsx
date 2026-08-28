"use client";

import Link from "next/link";
import { ArrowRight, Car, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { useDemoState } from "@/components/state/demo-state";
import { formatPlate, personas } from "@/lib/personas";

/**
 * Wraps anything tied to a specific citizen's record. Personal pages should not render
 * someone's challans or documents to a signed-out visitor just because the data is mocked.
 *
 * The gate is deliberately not a redirect: it explains what is behind it, offers one-click
 * entry as any demo citizen, and points to the genuinely public vehicle check so a visitor
 * who does not want an account still has somewhere to go.
 */
export function SignedOutGate({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  const { signedIn, ready, signIn, switchPersona } = useDemoState();
  const router = useRouter();

  // Until the stored session has been read we cannot know which of the two states to show.
  // Reserve the height of the sign-in panel, which is what a first-time visitor gets, so
  // the common path resolves with no layout shift at all.
  if (!ready) return <div className="page-wrap section-space" aria-busy="true">
    <div className="mx-auto min-h-[811px] max-w-2xl sm:min-h-[554px]" />
  </div>;
  if (signedIn) return <>{children}</>;

  function enter(personaId: string) {
    switchPersona(personaId);
    signIn();
    router.refresh();
  }

  return <div className="page-wrap section-space">
    <div className="mx-auto max-w-2xl rounded-lg border border-line bg-surface p-6 shadow-2 sm:p-9">
      <span className="grid size-12 place-items-center rounded bg-blue-10 text-blue-70"><LockKeyhole className="size-6" aria-hidden="true" /></span>
      <h1 className="mt-5 text-balance text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-pretty text-ink-2">{description}</p>

      <p className="mt-7 text-[0.68rem] font-bold uppercase tracking-[.09em] text-ink-3">Enter as a demo citizen</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {personas.map((persona) => <li key={persona.id}>
          <button
            onClick={() => enter(persona.id)}
            className="flex w-full min-h-[68px] items-center gap-3 rounded border border-line p-3 text-left hover:border-blue-60 hover:bg-blue-05"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-10 text-xs font-bold text-blue-70" aria-hidden="true">
              {persona.displayName.split(" ").map((part) => part[0]).join("")}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{persona.displayName}</span>
              <span className="mono block truncate text-xs text-ink-3">{formatPlate(persona.vehicle.registrationNumber)}</span>
            </span>
          </button>
        </li>)}
      </ul>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row">
        <Link href="/login" className={`${buttonVariants({ variant: "secondary" })} flex-1`}>Use the full sign-in journey</Link>
        <Link href="/vehicle/lookup" className={`${buttonVariants({ variant: "quiet" })} flex-1`}>
          <Car className="size-5" aria-hidden="true" />Check a vehicle instead<ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <p className="mt-4 text-xs text-ink-3">The public vehicle check never needs an account. Only records tied to a person do.</p>
    </div>
  </div>;
}
