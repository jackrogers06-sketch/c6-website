"use client";

import { useEffect, useRef } from "react";
import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { EMPLOYER_ROLES, HIRE_COUNTS, HIRING_TIMELINES, TEAM_LOCATIONS, validateEmployerEnquiry } from "@/lib/validation";
import { BlockedNotice, CheckboxGroup, Honeypot, PrivacyAck, SelectField, TextArea, TextField } from "./fields";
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
      if (field !== "capability") return;
      const box = [...(formRef.current?.querySelectorAll<HTMLInputElement>('input[name="roles"]') ?? [])]
        .find((b) => b.value.toLowerCase() === role.toLowerCase() || role.toLowerCase().startsWith(b.value.toLowerCase()));
      if (box) box.checked = true;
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
          <TextField name="name" label="Full name" required autoComplete="name" error={errors.name} />
          <TextField name="email" label="Work email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
          <TextField name="company" label="Company you're hiring for" required autoComplete="organization" error={errors.company} />
          <SelectField name="teamLocation" label="Where is your team based?" required options={TEAM_LOCATIONS} error={errors.teamLocation} />
        </div>
        <CheckboxGroup name="roles" label="Which roles do you need? Choose as many as you like." required options={EMPLOYER_ROLES} error={errors.roles} />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField name="hires" label="How many people?" required options={HIRE_COUNTS} error={errors.hires} />
          <SelectField name="timeline" label="When should they start?" required options={HIRING_TIMELINES} error={errors.timeline} />
        </div>
        <TextArea name="details" label="Anything else we should know?" hint="For example, the tools your team uses or what you want this hire to achieve." maxLength={2000} error={errors.details} />
        <PrivacyAck error={errors.privacyAck} />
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
