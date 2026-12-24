"use client";

import { useEffect, useRef } from "react";
import type { IntegrationStatus } from "@/lib/config";
import { track } from "@/lib/analytics";
import { EXPERIENCE_BANDS, FEATURE_OPTIONS, TALENT_ROLES, validateTalentApplication } from "@/lib/validation";
import { BlockedNotice, Checkbox, CheckboxGroup, Honeypot, SelectField, TextArea, TextField } from "./fields";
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
      if (field !== "targetRole") return;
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
          <TextField name="name" label="Full name" required autoComplete="name" error={errors.name} />
          <TextField name="email" label="Email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
        </div>
        <TextField name="location" label="Where are you based?" hint="City and country." required autoComplete="address-level2" placeholder="e.g. Colombo, Sri Lanka" error={errors.location} />
        <CheckboxGroup name="roles" label="Which roles suit you best? Choose up to 3." required options={TALENT_ROLES} error={errors.roles} />
        <SelectField name="experience" label="Years of relevant experience" required options={EXPERIENCE_BANDS} error={errors.experience} />
        <TextArea name="tools" label="Which tools do you use most?" hint="Include any AI tools." required rows={3} maxLength={1000} error={errors.tools} />
        <TextField name="profileUrl" label="Link to your CV or LinkedIn profile" required inputMode="url" placeholder="linkedin.com/in/…" error={errors.profileUrl} />
        <Checkbox name="privacyAck" required error={errors.privacyAck}>
          Yes, C6 can use my details to consider me for current and future roles, as set out in the <a href="/privacy" target="_blank" className="text-chalk underline underline-offset-4 hover:text-lime">privacy notice</a>. <span aria-hidden className="text-lime">*</span>
        </Checkbox>
        <CheckboxGroup type="radio" name="featureConsent" label="Would you also be happy to be featured on the C6 website?" hint="This won't affect your application. We'd check your profile and photo with you before publishing, and you can change your mind at any time." options={FEATURE_OPTIONS} error={errors.featureConsent} />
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
