"use client";

/**
 * Consent-aware event tracking. Events go to window.dataLayer (Google Tag
 * Manager) only after the visitor accepts analytics cookies. Never pass
 * personal data (names, emails, free text) as event properties.
 */
export type AnalyticsEvent =
  | "employer_cta_click"
  | "offer_cta_click"
  | "employer_enquiry_submitted"
  | "booking_click"
  | "talent_cta_click"
  | "talent_application_submitted"
  | "interest_registered"
  | "readiness_started"
  | "readiness_completed";

const CONSENT_KEY = "c6_analytics_consent";
const UTM_KEY = "c6_utm";

export type Consent = "granted" | "denied" | null;

export function getConsent(): Consent {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CONSENT_KEY);
  return v === "granted" || v === "denied" ? v : null;
}

export function setConsent(value: "granted" | "denied") {
  window.localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new Event("c6:consent"));
}

export function track(event: AnalyticsEvent, props: Record<string, string> = {}) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  const w = window as unknown as { dataLayer?: object[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...props });
}

/** Remember UTM parameters for this browser session (stored locally, sent only with form submissions). */
export function captureUtm() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const [k, v] of params) if (k.startsWith("utm_")) utm[k] = v;
  if (Object.keys(utm).length) window.sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
}

export function getUtm(): Record<string, string> {
  try {
    return JSON.parse(window.sessionStorage.getItem(UTM_KEY) ?? "{}");
  } catch {
    return {};
  }
}
