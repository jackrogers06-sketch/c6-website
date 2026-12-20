"use client";

import { useEffect, useRef } from "react";
import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { HIRING_TIMELINES, validateEmployerEnquiry } from "@/lib/validation";
import { BlockedNotice, Checkbox, Honeypot, PrivacyAck, SelectField, TextArea, TextField } from "./fields";
import { useFormSubmit } from "./useFormSubmit";
import { ROLE_EVENT } from "../RoleLink";

type Copy = { submit: string; success: string; successBooking: string; bookingCta: string };

export function EmployerForm({ status, copy }: { status: IntegrationStatus; copy: Copy }) {
  const { state, errors, onSubmit } = useFormSubmit("/api/enquiries/employer", validateEmployerEnquiry);
  const blocked = status === "blocked";
  const formRef = useRef<HTMLFormElement>(null);

  // Clicking a role in the roles index pre-fills the role field.
  useEffect(() => {
    const onRole = (e: Event) => {
      const { role, field } = (e as CustomEvent<{ role: string; field: string }>).detail;
      const input = formRef.current?.querySelector<HTMLInputElement>(`[name="${field}"]`);
      if (input && field === "capability") input.value = role;
    };
    window.addEventListener(ROLE_EVENT, onRole);
    return () => window.removeEventListener(ROLE_EVENT, onRole);
  }, []);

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
      ref={formRef}
      noValidate
      onSubmit={(e) => onSubmit(e, () => track("employer_enquiry_submitted"))}
      className="relative space-y-5 card-premium rounded-3xl p-6 shadow-[0_40px_120px_-40px_rgb(143_249_3/0.25)] sm:p-10"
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
        <TextField name="capability" label="Business challenge or capability" required placeholder="e.g. more pipeline, extended support hours, an AI-enabled EA" error={errors.capability} />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField name="timeline" label="Hiring timeline" required options={HIRING_TIMELINES} error={errors.timeline} />
          <TextField name="hires" label="Team size" inputMode="numeric" placeholder="e.g. 3" error={errors.hires} />
        </div>
        <TextArea name="details" label="Anything else we should know?" maxLength={2000} error={errors.details} />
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
