/**
 * Form schemas and validation. Pure functions, shared by the browser (for
 * instant feedback) and the API routes (the source of truth).
 */

export const HIRING_TIMELINES = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just exploring",
] as const;

export const EXPERIENCE_BANDS = [
  "Graduate / under 1 year",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
] as const;

export type FieldErrors = Record<string, string>;
export type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

export interface EmployerEnquiry {
  kind: "enquiry";
  name: string;
  email: string;
  company: string;
  website?: string;
  capability: string;
  timeline: string;
  hires?: string;
  details?: string;
  privacyAck: true;
  marketingConsent: boolean;
}

export interface TalentApplication {
  kind: "application";
  name: string;
  email: string;
  city: string;
  targetRole: string;
  experience: string;
  profileUrl?: string;
  motivation: string;
  privacyAck: true;
  marketingConsent: boolean;
}

/** Short "register interest" form used while the site is in stealth mode. */
export interface InterestRegistration {
  kind: "interest";
  audience: "employer" | "talent";
  name: string;
  email: string;
  organisation?: string;
  privacyAck: true;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Common free-mail domains: a work email is requested for employer enquiries. */
const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "hotmail.com", "hotmail.co.uk",
  "outlook.com", "live.com", "icloud.com", "aol.com", "proton.me", "protonmail.com",
]);

type Input = Record<string, unknown>;

class Checker {
  errors: FieldErrors = {};
  constructor(private input: Input) {}

  text(field: string, label: string, opts: { required?: boolean; max?: number; min?: number } = {}) {
    const { required = false, max = 200, min = 0 } = opts;
    const raw = this.input[field];
    if (raw !== undefined && raw !== null && typeof raw !== "string") {
      this.errors[field] = `${label} is invalid.`;
      return undefined;
    }
    const v = (raw ?? "").toString().trim();
    if (!v) {
      if (required) this.errors[field] = `Please enter ${label.toLowerCase()}.`;
      return undefined;
    }
    if (v.length > max) this.errors[field] = `${label} must be ${max} characters or fewer.`;
    else if (v.length < min) this.errors[field] = `${label} must be at least ${min} characters.`;
    return v;
  }

  email(field: string, opts: { work?: boolean } = {}) {
    const v = this.text(field, opts.work ? "Your work email" : "Your email", { required: true, max: 254 });
    if (v === undefined || this.errors[field]) return v;
    if (!EMAIL_RE.test(v)) {
      this.errors[field] = "Please enter a valid email address.";
    } else if (opts.work && FREE_MAIL.has(v.split("@")[1].toLowerCase())) {
      this.errors[field] = "Please use your work email address.";
    }
    return v.toLowerCase();
  }

  url(field: string, label: string) {
    const v = this.text(field, label, { max: 300 });
    if (!v || this.errors[field]) return v;
    const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
    try {
      const u = new URL(withScheme);
      if (!u.hostname.includes(".")) throw new Error("no tld");
      return u.toString();
    } catch {
      this.errors[field] = `Please enter a valid web address for ${label.toLowerCase()}.`;
      return undefined;
    }
  }

  choice(field: string, label: string, options: readonly string[]) {
    const v = this.text(field, label, { required: true, max: 100 });
    if (v !== undefined && !options.includes(v)) this.errors[field] = `Please choose ${label.toLowerCase()}.`;
    return v;
  }

  ack(field: string) {
    const v = this.input[field];
    if (v !== true && v !== "true" && v !== "on") {
      this.errors[field] = "Please confirm you have read the privacy notice.";
    }
    return true as const;
  }

  bool(field: string) {
    const v = this.input[field];
    return v === true || v === "true" || v === "on";
  }

  result<T>(data: T): Result<T> {
    return Object.keys(this.errors).length ? { ok: false, errors: this.errors } : { ok: true, data };
  }
}

export function validateEmployerEnquiry(input: Input): Result<EmployerEnquiry> {
  const c = new Checker(input);
  const data: EmployerEnquiry = {
    kind: "enquiry",
    name: c.text("name", "Your name", { required: true, max: 100 })!,
    email: c.email("email", { work: true })!,
    company: c.text("company", "Your company", { required: true, max: 150 })!,
    website: c.url("website", "Company website"),
    capability: c.text("capability", "Your business challenge or the capability you need", { required: true, max: 200 })!,
    timeline: c.choice("timeline", "A hiring timeline", HIRING_TIMELINES)!,
    hires: c.text("hires", "Team size", { max: 20 }),
    details: c.text("details", "Additional details", { max: 2000 }),
    privacyAck: c.ack("privacyAck"),
    marketingConsent: c.bool("marketingConsent"),
  };
  if (data.hires && !c.errors.hires && !/^\d{1,4}(\s*[-–+]\s*\d{0,4})?\+?$/.test(data.hires)) {
    c.errors.hires = "Please enter a number, for example 3 or 5–10.";
  }
  return c.result(data);
}

export function validateTalentApplication(input: Input): Result<TalentApplication> {
  const c = new Checker(input);
  return c.result<TalentApplication>({
    kind: "application",
    name: c.text("name", "Your name", { required: true, max: 100 })!,
    email: c.email("email")!,
    city: c.text("city", "Your city", { required: true, max: 100 })!,
    targetRole: c.text("targetRole", "Your target role", { required: true, max: 150 })!,
    experience: c.choice("experience", "An experience band", EXPERIENCE_BANDS)!,
    profileUrl: c.url("profileUrl", "LinkedIn or portfolio"),
    motivation: c.text("motivation", "A short motivation", { required: true, min: 20, max: 1500 })!,
    privacyAck: c.ack("privacyAck"),
    marketingConsent: c.bool("marketingConsent"),
  });
}

export function validateInterest(input: Input, audience: "employer" | "talent"): Result<InterestRegistration> {
  const c = new Checker(input);
  return c.result<InterestRegistration>({
    kind: "interest",
    audience,
    name: c.text("name", "Your name", { required: true, max: 100 })!,
    email: c.email("email", { work: audience === "employer" })!,
    organisation: c.text("organisation", audience === "employer" ? "Your company" : "Your city", {
      required: audience === "employer",
      max: 150,
    }),
    privacyAck: c.ack("privacyAck"),
  });
}

/** UTM parameters are kept with the lead in the CRM, never sent to analytics. */
export function pickUtm(input: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "object") return out;
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const v = (input as Record<string, unknown>)[key];
    if (typeof v === "string" && v.trim()) out[key] = v.trim().slice(0, 150);
  }
  return out;
}
