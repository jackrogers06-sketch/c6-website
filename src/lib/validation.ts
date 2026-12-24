/**
 * Form schemas and validation. Pure functions, shared by the browser (for
 * instant feedback) and the API routes (the source of truth).
 */

// Options agreed with Jack for the hiring and talent forms (Dec 2026).
export const ROLE_OPTIONS = [
  "GTM engineer", "GTM associate", "SDR", "RevOps", "AI operations", "Founders associate",
  "Marketing and growth", "AI-powered executive assistant", "Forward deployed engineer",
  "SOC analyst", "Cloud security engineer", "Data engineer",
] as const;
export const EMPLOYER_ROLES = [...ROLE_OPTIONS, "Not sure yet"] as const;
export const TALENT_ROLES = [...ROLE_OPTIONS, "Something else"] as const;
export const TEAM_LOCATIONS = ["United Kingdom", "United States", "UAE", "Australia", "Somewhere else"] as const;
export const HIRE_COUNTS = ["1", "2 to 3", "4 to 10", "More than 10", "Not sure yet"] as const;
export const HIRING_TIMELINES = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"] as const;
export const EXPERIENCE_BANDS = ["Less than 1", "1 to 2", "3 to 5", "More than 5"] as const;
export const FEATURE_OPTIONS = ["Yes, I'm happy to be featured", "No thanks"] as const;

export type FieldErrors = Record<string, string>;
export type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

export interface EmployerEnquiry {
  kind: "enquiry";
  name: string;
  email: string;
  company: string;
  teamLocation: string;
  roles: string[];
  hires: string;
  timeline: string;
  details?: string;
  privacyAck: true;
}

export interface TalentApplication {
  kind: "application";
  name: string;
  email: string;
  location: string;
  roles: string[];
  experience: string;
  tools: string;
  profileUrl: string;
  privacyAck: true;
  featureConsent?: string;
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

  choices(field: string, label: string, options: readonly string[], max = options.length) {
    const raw = this.input[field];
    const list = (Array.isArray(raw) ? raw : typeof raw === "string" && raw ? [raw] : []).filter((v): v is string => typeof v === "string");
    const picked = [...new Set(list.map((v) => v.trim()))].filter(Boolean);
    if (!picked.length) this.errors[field] = `Please choose ${label.toLowerCase()}.`;
    else if (picked.some((v) => !options.includes(v))) this.errors[field] = `Please choose ${label.toLowerCase()}.`;
    else if (picked.length > max) this.errors[field] = `Please choose up to ${max}.`;
    return picked;
  }

  optionalChoice(field: string, options: readonly string[]) {
    const v = typeof this.input[field] === "string" ? (this.input[field] as string).trim() : "";
    if (!v) return undefined;
    if (!options.includes(v)) this.errors[field] = "Please choose one of the options.";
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
  return c.result<EmployerEnquiry>({
    kind: "enquiry",
    name: c.text("name", "Your full name", { required: true, max: 100 })!,
    email: c.email("email", { work: true })!,
    company: c.text("company", "Your company", { required: true, max: 150 })!,
    teamLocation: c.choice("teamLocation", "Where your team is based", TEAM_LOCATIONS)!,
    roles: c.choices("roles", "At least one role", EMPLOYER_ROLES),
    hires: c.choice("hires", "How many people", HIRE_COUNTS)!,
    timeline: c.choice("timeline", "A start date", HIRING_TIMELINES)!,
    details: c.text("details", "Additional details", { max: 2000 }),
    privacyAck: c.ack("privacyAck"),
  });
}

export function validateTalentApplication(input: Input): Result<TalentApplication> {
  const c = new Checker(input);
  const profileUrl = c.url("profileUrl", "Your CV or LinkedIn link");
  if (!profileUrl && !c.errors.profileUrl) c.errors.profileUrl = "Please share a link to your CV or LinkedIn profile.";
  return c.result<TalentApplication>({
    kind: "application",
    name: c.text("name", "Your full name", { required: true, max: 100 })!,
    email: c.email("email")!,
    location: c.text("location", "Your city and country", { required: true, max: 120 })!,
    roles: c.choices("roles", "At least one role", TALENT_ROLES, 3),
    experience: c.choice("experience", "Your years of experience", EXPERIENCE_BANDS)!,
    tools: c.text("tools", "The tools you use", { required: true, min: 3, max: 1000 })!,
    profileUrl: profileUrl!,
    privacyAck: c.ack("privacyAck"),
    featureConsent: c.optionalChoice("featureConsent", FEATURE_OPTIONS),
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
