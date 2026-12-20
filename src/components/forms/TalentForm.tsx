"use client";

import { useEffect, useRef } from "react";
import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { EXPERIENCE_BANDS, validateTalentApplication } from "@/lib/validation";
import { BlockedNotice, Checkbox, Honeypot, PrivacyAck, SelectField, TextArea, TextField } from "./fields";
import { useFormSubmit } from "./useFormSubmit";
import { ROLE_EVENT } from "../RoleLink";

type Copy = { submit: string; success: string; disclaimer: string };

export function TalentForm({ status, copy }: { status: IntegrationStatus; copy: Copy }) {
  const { state, errors, onSubmit } = useFormSubmit("/api/enquiries/talent", validateTalentApplication);
  const blocked = status === "blocked";
  const formRef = useRef<HTMLFormElement>(null);

  // Clicking a role in the roles index pre-fills the role field.
  useEffect(() => {
    const onRole = (e: Event) => {
      const { role, field } = (e as CustomEvent<{ role: string; field: string }>).detail;
      const input = formRef.current?.querySelector<HTMLInputElement>(`[name="${field}"]`);
      if (input && field === "targetRole") input.value = role;
    };
    window.addEventListener(ROLE_EVENT, onRole);
    return () => window.removeEventListener(ROLE_EVENT, onRole);
  }, []);

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-3xl border border-lime/50 bg-lime/5 p-8">
        <p className="font-display text-2xl font-semibold leading-snug text-chalk">{copy.success}</p>
        <p className="mt-4 text-sm text-chalk/70">{copy.disclaimer}</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => onSubmit(e, () => track("talent_application_submitted"))}
      className="relative space-y-5 card-premium rounded-3xl p-6 shadow-[0_40px_120px_-40px_rgb(143_249_3/0.25)] sm:p-10"
    >
      <fieldset disabled={blocked || state.status === "submitting"} className="space-y-5">
        <legend className="sr-only">Talent application</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="name" label="Name" required autoComplete="name" error={errors.name} />
          <TextField name="email" label="Email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
          <TextField name="city" label="Location (city)" required autoComplete="address-level2" placeholder="e.g. Colombo" error={errors.city} />
          <TextField name="targetRole" label="Target role" required placeholder="e.g. SDR, data engineer" error={errors.targetRole} />
        </div>
        <SelectField name="experience" label="Experience" required options={EXPERIENCE_BANDS} error={errors.experience} />
        <TextField name="profileUrl" label="LinkedIn or portfolio" inputMode="url" placeholder="linkedin.com/in/…" error={errors.profileUrl} />
        <TextArea
          name="motivation"
          label="Why C6? A short motivation"
          required
          rows={5}
          maxLength={1500}
          hint="A few sentences is plenty. Please don’t include ID numbers, salary details or other sensitive information."
          error={errors.motivation}
        />
        <PrivacyAck error={errors.privacyAck} />
        <Checkbox name="marketingConsent">
          I’d like to hear about C6 news, events and future opportunities by email. Optional, and separate from your application. You can unsubscribe at any time.
        </Checkbox>
        <Honeypot />
        {state.status === "error" && <p role="alert" className="text-sm text-[#ff9b8a]">{state.message}</p>}
        {blocked ? (
          <BlockedNotice>Applications open soon. This form is disabled until our application system is connected.</BlockedNotice>
        ) : (
          <button type="submit" className="btn-lime w-full sm:w-auto">
            {state.status === "submitting" ? "Sending…" : copy.submit}
          </button>
        )}
        <p className="text-xs text-chalk/60">{copy.disclaimer}</p>
        {status === "mock" && <p className="text-xs text-chalk/60">Test mode: submissions are checked but not stored.</p>}
      </fieldset>
    </form>
  );
}
