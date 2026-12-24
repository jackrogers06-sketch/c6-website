import { describe, expect, it } from "vitest";
import { pickUtm, validateEmployerEnquiry, validateInterest, validateTalentApplication } from "@/lib/validation";

const employer = {
  name: "Alex Smith",
  email: "alex@acme.co.uk",
  company: "Acme",
  teamLocation: "United Kingdom",
  roles: ["SDR", "GTM engineer"],
  hires: "2 to 3",
  timeline: "In 1 to 3 months",
  privacyAck: true,
};

const talent = {
  name: "Nimali Perera",
  email: "nimali@gmail.com",
  location: "Colombo, Sri Lanka",
  roles: ["SDR"],
  experience: "1 to 2",
  tools: "HubSpot, ChatGPT, Claude",
  profileUrl: "linkedin.com/in/nimali",
  privacyAck: true,
};

describe("employer enquiry", () => {
  it("accepts a valid enquiry with several roles", () => {
    const r = validateEmployerEnquiry(employer);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.roles).toEqual(["SDR", "GTM engineer"]);
  });

  it("rejects roles that aren't on the list, and requires at least one", () => {
    expect(validateEmployerEnquiry({ ...employer, roles: ["Astronaut"] }).ok).toBe(false);
    expect(validateEmployerEnquiry({ ...employer, roles: [] }).ok).toBe(false);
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

  it("requires a CV or LinkedIn link and allows at most 3 roles", () => {
    const r = validateTalentApplication({ ...talent, profileUrl: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.profileUrl).toBeDefined();
    expect(validateTalentApplication({ ...talent, roles: ["SDR", "RevOps", "AI operations", "Data engineer"] }).ok).toBe(false);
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
