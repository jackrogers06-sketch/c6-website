"use client";

import Link from "next/link";
import type { ReactNode } from "react";

const inputBase =
  "mt-2 block w-full rounded-xl border bg-transparent px-4 py-3 text-base text-chalk placeholder:text-chalk/40 transition focus:border-lime focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-lime/40";

function describedBy(name: string, error?: string, hint?: string) {
  return [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined;
}

type Common = { name: string; label: string; error?: string; required?: boolean; hint?: string };

function Label({ name, label, required }: Common) {
  return (
    <label htmlFor={name} className="text-sm font-medium text-chalk">
      {label} {required ? <span aria-hidden className="text-lime">*</span> : <span className="font-normal text-chalk/60">(optional)</span>}
    </label>
  );
}

function Messages({ name, error, hint }: Common) {
  return (
    <>
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-xs text-chalk/60">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-[#ff9b8a]">{error}</p>}
    </>
  );
}

export function TextField(props: Common & { type?: string; autoComplete?: string; inputMode?: "text" | "email" | "url" | "numeric"; placeholder?: string }) {
  const { name, error, required, hint, type = "text", autoComplete, inputMode, placeholder } = props;
  return (
    <div>
      <Label {...props} />
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${inputBase} ${error ? "border-[#ff9b8a]" : "border-chalk/20"}`}
      />
      <Messages {...props} />
    </div>
  );
}

export function TextArea(props: Common & { rows?: number; maxLength?: number }) {
  const { name, error, required, hint, rows = 4, maxLength } = props;
  return (
    <div>
      <Label {...props} />
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${inputBase} resize-y ${error ? "border-[#ff9b8a]" : "border-chalk/20"}`}
      />
      <Messages {...props} />
    </div>
  );
}

export function SelectField(props: Common & { options: readonly string[] }) {
  const { name, error, required, hint, options } = props;
  return (
    <div>
      <Label {...props} />
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${inputBase} appearance-none bg-ink ${error ? "border-[#ff9b8a]" : "border-chalk/20"}`}
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Messages {...props} />
    </div>
  );
}

/** Multiple choice: a group of tick boxes sharing one name. */
export function CheckboxGroup(props: Common & { options: readonly string[]; type?: "checkbox" | "radio" }) {
  const { name, label, error, required, hint, options, type = "checkbox" } = props;
  return (
    <fieldset aria-describedby={describedBy(name, error, hint)} aria-invalid={!!error} data-group={type === "checkbox" ? name : undefined}>
      <legend className="text-sm font-medium text-chalk">
        {label} {required ? <span aria-hidden className="text-lime">*</span> : <span className="font-normal text-chalk/60">(optional)</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm text-chalk/85 transition has-[:checked]:border-lime has-[:checked]:bg-lime/10 has-[:checked]:text-chalk has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lime/50 ${error ? "border-[#ff9b8a]" : "border-chalk/20 hover:border-chalk/40"}`}>
            <input id={i === 0 ? name : undefined} type={type} name={name} value={o} className="h-4 w-4 shrink-0 accent-lime" />
            {o}
          </label>
        ))}
      </div>
      <Messages {...props} />
    </fieldset>
  );
}

export function Checkbox({ name, children, error, required }: { name: string; children: ReactNode; error?: string; required?: boolean }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={name}
          name={name}
          type="checkbox"
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-lime"
        />
        <label htmlFor={name} className="text-sm leading-relaxed text-chalk/80">{children}</label>
      </div>
      {error && <p id={`${name}-error`} className="mt-1.5 pl-8 text-sm text-[#ff9b8a]">{error}</p>}
    </div>
  );
}

export function PrivacyAck({ error }: { error?: string }) {
  return (
    <Checkbox name="privacyAck" required error={error}>
      I have read the{" "}
      <Link href="/privacy" target="_blank" className="text-chalk underline underline-offset-4 hover:text-lime">privacy notice</Link>{" "}
      and understand how C6 will use my details. <span aria-hidden className="text-lime">*</span>
    </Checkbox>
  );
}

/** Hidden from people; bots that fill it are silently ignored by the server. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="company_url_confirm">Leave this field empty</label>
      <input id="company_url_confirm" name="company_url_confirm" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function BlockedNotice({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="rounded-xl border border-dashed border-chalk/30 p-4 text-sm text-chalk/80">{children}</p>
  );
}
