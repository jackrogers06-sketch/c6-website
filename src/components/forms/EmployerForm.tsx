"use client";

import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { HIRING_TIMELINES, validateEmployerEnquiry } from "@/lib/validation";
import { BlockedNotice, Checkbox, Honeypot, PrivacyAck, SelectField, TextArea, TextField } from "./fields";
import { useFormSubmit } from "./useFormSubmit";

type Copy = { submit: string; success: string; successBooking: string; bookingCta: string };

export function EmployerForm({ status, copy }: { status: IntegrationStatus; copy: Copy }) {
  const { state, errors, onSubmit } = useFormSubmit("/api/enquiries/employer", validateEmployerEnquiry);
  const blocked = status === "blocked";

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-3xl border border-lime/50 bg-lime/5 p-8">
        <p className="font-display text-2xl font-semibold text-chalk">{copy.success}</p>
        {state.bookingUrl && (
          <>
            <p className="mt-4 text-chalk/80">{copy.successBooking}</p>
            <a
              href={state.bookingUrl}
              target="_blank"
              rel="noopener"
              onClick={() => track("booking_click", { cta_location: "employer_confirmation" })}
              className="btn-lime mt-6"
            >
              {copy.bookingCta} <span aria-hidden>↗</span>
            </a>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => onSubmit(e, () => track("employer_enquiry_submitted"))}
      className="relative space-y-5 rounded-3xl border border-chalk/12 bg-chalk/[0.03] p-6 sm:p-8"
      aria-describedby={blocked ? "employer-blocked" : undefined}
    >
      <fieldset disabled={blocked || state.status === "submitting"} className="space-y-5">
        <legend className="sr-only">Employer enquiry</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="name" label="Name" required autoComplete="name" error={errors.name} />
          <TextField name="email" label="Work email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
          <TextField name="company" label="Company" required autoComplete="organization" error={errors.company} />
          <TextField name="website" label="Company website" inputMode="url" autoComplete="url" placeholder="example.com" error={errors.website} />
        </div>
        <TextField name="capability" label="Role or capability" required placeholder="e.g. SDRs, RevOps, executive assistant" error={errors.capability} />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField name="timeline" label="Hiring timeline" required options={HIRING_TIMELINES} error={errors.timeline} />
          <TextField name="hires" label="Number of hires" inputMode="numeric" placeholder="e.g. 3" error={errors.hires} />
        </div>
        <TextArea name="details" label="Additional details" maxLength={2000} error={errors.details} />
        <PrivacyAck error={errors.privacyAck} />
        <Checkbox name="marketingConsent">
          I’d like to receive occasional updates from C6 by email. You can unsubscribe at any time.
        </Checkbox>
        <Honeypot />
        {state.status === "error" && (
          <p role="alert" className="text-sm text-[#ff9b8a]">{state.message}</p>
        )}
        {blocked ? (
          <BlockedNotice>
            <span id="employer-blocked">Online enquiries open soon. This form is disabled until our enquiry system is connected.</span>
          </BlockedNotice>
        ) : (
          <button type="submit" className="btn-lime w-full sm:w-auto">
            {state.status === "submitting" ? "Sending…" : copy.submit}
          </button>
        )}
        {status === "mock" && <p className="text-xs text-chalk/60">Test mode: submissions are checked but not stored.</p>}
      </fieldset>
    </form>
  );
}
