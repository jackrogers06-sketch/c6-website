"use client";

import { useState } from "react";
import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { validateInterest } from "@/lib/validation";
import { BlockedNotice, Honeypot, PrivacyAck, TextField } from "./fields";
import { useFormSubmit } from "./useFormSubmit";

type Audience = "employer" | "talent";
type Labels = { employer: string; talent: string };

/** Stealth-mode "register interest": two buttons, each opening a short form on its own pipeline. */
export function InterestChooser({ labels, status }: { labels: Labels; status: Record<Audience, IntegrationStatus> }) {
  const [audience, setAudience] = useState<Audience | null>(null);

  return (
    <div className="w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row" role="group" aria-label="Register interest">
        {(["employer", "talent"] as const).map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={audience === a}
            onClick={() => {
              setAudience(a);
              track(a === "employer" ? "employer_cta_click" : "talent_cta_click", { cta_location: "stealth" });
            }}
            className={audience === a ? "btn-lime" : a === "employer" && !audience ? "btn-lime" : "btn-ghost-dark"}
          >
            {labels[a]}
          </button>
        ))}
      </div>
      {audience && <InterestForm key={audience} audience={audience} status={status[audience]} />}
    </div>
  );
}

function InterestForm({ audience, status }: { audience: Audience; status: IntegrationStatus }) {
  const validate = (input: Record<string, unknown>) => validateInterest(input, audience);
  const { state, errors, onSubmit } = useFormSubmit(`/api/enquiries/${audience}`, validate, { kind: "interest" });

  if (state.status === "success") {
    return (
      <p role="status" aria-live="polite" className="mt-8 rounded-2xl border border-lime/50 bg-lime/5 p-6 font-display text-lg text-chalk">
        Thank you. We’ve noted your interest and will be in touch when we’re ready.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={(e) => onSubmit(e, () => track("interest_registered", { audience }))} className="relative mt-8 space-y-4 text-left">
      <fieldset disabled={status === "blocked" || state.status === "submitting"} className="space-y-4">
        <legend className="sr-only">{audience === "employer" ? "Employer interest" : "Talent interest"}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label="Name" required autoComplete="name" error={errors.name} />
          <TextField
            name="email"
            label={audience === "employer" ? "Work email" : "Email"}
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            error={errors.email}
          />
        </div>
        <TextField
          name="organisation"
          label={audience === "employer" ? "Company" : "City"}
          required={audience === "employer"}
          autoComplete={audience === "employer" ? "organization" : "address-level2"}
          error={errors.organisation}
        />
        <PrivacyAck error={errors.privacyAck} />
        <Honeypot />
        {state.status === "error" && <p role="alert" className="text-sm text-[#ff9b8a]">{state.message}</p>}
        {status === "blocked" ? (
          <BlockedNotice>Registration opens soon.</BlockedNotice>
        ) : (
          <button type="submit" className="btn-lime">{state.status === "submitting" ? "Sending…" : "Register interest"}</button>
        )}
      </fieldset>
    </form>
  );
}
