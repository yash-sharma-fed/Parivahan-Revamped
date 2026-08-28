"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound } from "lucide-react";
import { useDemoState } from "@/components/state/demo-state";
import { formatPlate, personas } from "@/lib/personas";

/**
 * One-click entry into each demo scenario. The full mobile OTP and DigiLocker journeys still
 * exist below this panel; this exists so a reviewer can reach a populated account in a single
 * click rather than typing a code to see the same result.
 */
export function DemoSignIn() {
  const router = useRouter();
  const { signIn, switchPersona } = useDemoState();

  function enter(personaId: string) {
    switchPersona(personaId);
    signIn();
    router.push("/account");
  }

  return <section className="mx-auto w-full max-w-md rounded-lg border-2 border-blue-70 bg-surface p-6 shadow-2 sm:p-8">
    <div className="grid size-12 place-items-center rounded bg-blue-70 text-white"><KeyRound className="size-6" aria-hidden="true" /></div>
    <h1 className="mt-5 text-2xl font-bold">Sign in to the demo</h1>
    <p className="mt-2 text-sm text-ink-2">
      Pick a synthetic citizen to enter instantly. Each one starts from a different real situation.
      No credential is checked and no identity service is contacted.
    </p>
    <ul className="mt-5 space-y-2">
      {personas.map((persona) => <li key={persona.id}>
        <button
          onClick={() => enter(persona.id)}
          className="flex w-full min-h-[76px] items-center gap-3 rounded border border-line p-4 text-left hover:border-blue-60 hover:bg-blue-05"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-10 text-sm font-bold text-blue-70" aria-hidden="true">
            {persona.displayName.split(" ").map((part) => part[0]).join("")}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{persona.displayName}</span>
            <span className="block text-sm text-ink-2">{persona.scenario}</span>
            <span className="mono mt-0.5 block text-xs text-ink-3">{formatPlate(persona.vehicle.registrationNumber)}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-blue-70" aria-hidden="true" />
        </button>
      </li>)}
    </ul>
    <p className="mt-5 border-t border-line pt-4 text-xs text-ink-3">
      Prefer the full journey? The mobile OTP, DigiLocker consent, and lost-phone recovery flows are below. The prototype OTP is <b className="mono">246810</b>.
    </p>
  </section>;
}
