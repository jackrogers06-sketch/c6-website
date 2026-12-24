"use client";

import { useRef, useState, type FormEvent } from "react";
import { getUtm } from "@/lib/analytics";
import type { FieldErrors, Result } from "@/lib/validation";

type State =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string; errors: FieldErrors }
  | { status: "success"; bookingUrl?: string };

/**
 * Validates in the browser for fast feedback, then posts to the API. Success is
 * shown only after the server accepts the submission.
 */
export function useFormSubmit(endpoint: string, validate: (input: Record<string, unknown>) => Result<object>, extra: Record<string, unknown> = {}) {
  const [state, setState] = useState<State>({ status: "idle" });
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>, onSuccess?: () => void) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input: Record<string, unknown> = { ...extra };
    for (const [k, v] of fd.entries()) input[k] = typeof v === "string" ? v : "";
    const groups = new Set([...form.querySelectorAll<HTMLElement>("[data-group]")].map((g) => g.dataset.group!));
    for (const box of form.querySelectorAll<HTMLInputElement>("input[type=checkbox]")) {
      if (groups.has(box.name)) continue;
      input[box.name] = box.checked;
    }
    for (const g of groups) input[g] = fd.getAll(g).filter((v): v is string => typeof v === "string");

    const local = validate(input);
    if (!local.ok) {
      setState({ status: "error", message: "Please check the highlighted fields.", errors: local.errors });
      focusFirstError(form, local.errors);
      return;
    }

    setState({ status: "submitting" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, utm: getUtm(), _t: startedAt.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setState({ status: "success", bookingUrl: body.bookingUrl });
        onSuccess?.();
        return;
      }
      const errors: FieldErrors = body.errors ?? {};
      setState({ status: "error", message: body.message ?? "Something went wrong. Please try again.", errors });
      focusFirstError(form, errors);
    } catch {
      setState({ status: "error", message: "We couldn’t reach the server. Check your connection and try again.", errors: {} });
    }
  }

  const errors = state.status === "error" ? state.errors : {};
  return { state, errors, onSubmit };
}

function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  const first = Object.keys(errors)[0];
  if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
}
