import { describe, expect, it } from "vitest";
import { pickUtm, validateEmployerEnquiry, validateInterest, validateTalentApplication } from "@/lib/validation";

const employer = {
  name: "Alex Smith",
  email: "alex@acme.co.uk",
  company: "Acme",
  website: "acme.co.uk",
  capability: "Two SDRs",
  timeline: "1–3 months",
  hires: "2",
  privacyAck: true,
};

const talent = {
  name: "Nimali Perera",
  email: "nimali@gmail.com",
  city: "Colombo",
  targetRole: "SDR",
  experience: "1–3 years",
  motivation: "I want to build an international career in sales.",
  privacyAck: true,
};

describe("employer enquiry", () => {
  it("accepts a valid enquiry and normalises the website", () => {
    const r = validateEmployerEnquiry(employer);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.website).toBe("https://acme.co.uk/");
      expect(r.data.marketingConsent).toBe(false);
    }
  });

  it("requires a work email, not free mail", () => {
    const r = validateEmployerEnquiry({ ...employer, email: "alex@gmail.com" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.email).toMatch(/work email/);
  });

  it("requires the privacy acknowledgment and keeps marketing consent separate", () => {
    const r = validateEmployerEnquiry({ ...employer, privacyAck: false, marketingConsent: true });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(["privacyAck"]);
  });

  it("rejects unknown timelines and missing required fields", () => {
    const r = validateEmployerEnquiry({ ...employer, timeline: "yesterday", company: " " });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["company", "timeline"]);
  });

  it("rejects non-string values", () => {
    const r = validateEmployerEnquiry({ ...employer, name: { evil: true } });
    expect(r.ok).toBe(false);
  });
});

describe("talent application", () => {
  it("accepts a valid application (personal email allowed)", () => {
    expect(validateTalentApplication(talent).ok).toBe(true);
  });

  it("requires a meaningful motivation", () => {
    const r = validateTalentApplication({ ...talent, motivation: "hi" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.motivation).toBeDefined();
  });

  it("drops fields it does not ask for (no sensitive data kept)", () => {
    const r = validateTalentApplication({ ...talent, passport: "N1234567", salary: "100k" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(Object.keys(r.data)).not.toContain("passport");
  });
});

describe("stealth interest", () => {
  it("requires a company for employers but not talent", () => {
    expect(validateInterest({ name: "A", email: "a@acme.com", privacyAck: true }, "employer").ok).toBe(false);
    expect(validateInterest({ name: "A", email: "a@gmail.com", privacyAck: true }, "talent").ok).toBe(true);
  });
});

describe("utm", () => {
  it("keeps only utm_* string values", () => {
    expect(pickUtm({ utm_source: "linkedin", utm_medium: 3, email: "x@y.com" })).toEqual({ utm_source: "linkedin" });
  });
});
