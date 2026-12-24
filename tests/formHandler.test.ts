import { describe, expect, it, vi } from "vitest";
import { getConfig } from "@/lib/config";
import { createFormHandler } from "@/lib/formHandler";
import { createRateLimiter } from "@/lib/rateLimit";
import { validateEmployerEnquiry, validateTalentApplication } from "@/lib/validation";

const NOW = 1_800_000_000_000;
const validEmployer = {
  name: "Alex Smith", email: "alex@acme.co.uk", company: "Acme", teamLocation: "United Kingdom", roles: ["SDR"],
  hires: "1", timeline: "Within a month", privacyAck: true, _t: NOW - 60_000, utm: { utm_source: "linkedin" },
};

const validTalent = {
  name: "N", email: "n@gmail.com", location: "Kandy, Sri Lanka", roles: ["SDR"], experience: "1 to 2",
  tools: "HubSpot, ChatGPT", profileUrl: "linkedin.com/in/n", privacyAck: true, _t: NOW - 60_000,
};

function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://c6.test/api/enquiries/employer", {
    method: "POST",
    headers: { "content-type": "application/json", host: "c6.test", origin: "https://c6.test", "x-forwarded-for": "1.2.3.4", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function handler(env: Record<string, string>, fetchImpl?: typeof fetch, pipeline: "employer" | "talent" = "employer") {
  return createFormHandler(pipeline, pipeline === "employer" ? validateEmployerEnquiry : validateTalentApplication, {
    config: () => getConfig(env),
    limiter: createRateLimiter({ limit: 3, windowMs: 60_000 }),
    fetchImpl,
    now: () => NOW,
  });
}

describe("form API", () => {
  it("blocks submissions when no integration is configured", async () => {
    const res = await handler({})(request(validEmployer));
    expect(res.status).toBe(503);
  });

  it("accepts in mock mode without calling any webhook", async () => {
    const fetchImpl = vi.fn();
    const res = await handler({ FORMS_MOCK: "true" }, fetchImpl as unknown as typeof fetch)(request(validEmployer));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("sends to the employer webhook with the secret and returns the booking link", async () => {
    const fetchImpl = vi.fn(async () => new Response("ok"));
    const res = await handler(
      { EMPLOYER_WEBHOOK_URL: "https://crm.example/employer", TALENT_WEBHOOK_URL: "https://crm.example/talent", WEBHOOK_SECRET: "s3cret", BOOKING_URL: "https://book.example/c6" },
      fetchImpl as unknown as typeof fetch,
    )(request(validEmployer));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, bookingUrl: "https://book.example/c6" });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://crm.example/employer");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer s3cret");
    const sent = JSON.parse(init.body as string);
    expect(sent.pipeline).toBe("employer");
    expect(sent.utm).toEqual({ utm_source: "linkedin" });
    expect(sent).not.toHaveProperty("_t");
  });

  it("does not report success when the CRM fails", async () => {
    const fetchImpl = vi.fn(async () => new Response("no", { status: 500 }));
    const res = await handler({ EMPLOYER_WEBHOOK_URL: "https://crm.example/e" }, fetchImpl as unknown as typeof fetch)(request(validEmployer));
    expect(res.status).toBe(502);
    expect((await res.json()).ok).toBe(false);
  });

  it("returns field errors for invalid input", async () => {
    const res = await handler({ FORMS_MOCK: "true" })(request({ ...validEmployer, email: "nope" }));
    expect(res.status).toBe(422);
    expect((await res.json()).errors.email).toBeDefined();
  });

  it("silently drops honeypot and too-fast submissions", async () => {
    const fetchImpl = vi.fn();
    const h = handler({ EMPLOYER_WEBHOOK_URL: "https://crm.example/e" }, fetchImpl as unknown as typeof fetch);
    expect((await h(request({ ...validEmployer, company_url_confirm: "spam" }))).status).toBe(200);
    expect((await h(request({ ...validEmployer, _t: NOW - 500 }))).status).toBe(200);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rate limits repeated submissions", async () => {
    const h = handler({ FORMS_MOCK: "true" });
    for (let i = 0; i < 3; i++) expect((await h(request(validEmployer))).status).toBe(200);
    const res = await h(request(validEmployer));
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBeTruthy();
  });

  it("rejects cross-origin posts and non-JSON bodies", async () => {
    const h = handler({ FORMS_MOCK: "true" });
    expect((await h(request(validEmployer, { origin: "https://evil.example" }))).status).toBe(403);
    expect((await h(request("name=x", { "content-type": "application/x-www-form-urlencoded" }))).status).toBe(415);
    expect((await h(request("{not json"))).status).toBe(400);
  });

  it("keeps talent and employer pipelines separate", async () => {
    const fetchImpl = vi.fn(async () => new Response("ok"));
    const res = await handler(
      { EMPLOYER_WEBHOOK_URL: "https://crm.example/employer", TALENT_WEBHOOK_URL: "https://crm.example/talent", BOOKING_URL: "https://book.example" },
      fetchImpl as unknown as typeof fetch,
      "talent",
    )(request(validTalent));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true }); // no booking link for talent
    expect((fetchImpl.mock.calls[0] as unknown as [string])[0]).toBe("https://crm.example/talent");
  });

  it("blocks the talent form when only the employer pipeline is configured", async () => {
    const res = await handler({ EMPLOYER_WEBHOOK_URL: "https://crm.example/e" }, undefined, "talent")(request(validTalent));
    expect(res.status).toBe(503);
  });
});

describe("email delivery", () => {
  const EMAIL = { RESEND_API_KEY: "re_test", FORMS_NOTIFY_EMAIL: "inbox@c6.test" };

  it("emails the enquiry to the inbox, escaped, with reply-to set", async () => {
    const fetchImpl = vi.fn(async () => new Response("{}", { status: 200 }));
    const res = await handler(EMAIL, fetchImpl as unknown as typeof fetch)(request({ ...validEmployer, company: "Acme <b>" }));
    expect(res.status).toBe(200);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(init.body as string);
    expect(body.to).toEqual(["inbox@c6.test"]);
    expect(body.reply_to).toBe("alex@acme.co.uk");
    expect(body.subject).toContain("Acme <b>");
    expect(body.html).toContain("Acme &lt;b&gt;");
    expect(body.html).not.toContain("<b>");
  });

  it("never reports success when the email wasn't accepted", async () => {
    const fetchImpl = vi.fn(async () => new Response("bad", { status: 422 }));
    const res = await handler(EMAIL, fetchImpl as unknown as typeof fetch)(request(validEmployer));
    expect(res.status).toBe(502);
    expect((await res.json()).ok).toBe(false);
  });

  it("succeeds if the email lands even when the webhook fails", async () => {
    const fetchImpl = vi.fn(async (url: string) => new Response("", { status: url.includes("resend") ? 200 : 500 }));
    const res = await handler({ ...EMAIL, EMPLOYER_WEBHOOK_URL: "https://crm.example/e" }, fetchImpl as unknown as typeof fetch)(request(validEmployer));
    expect(res.status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("stays blocked without both the key and the inbox", async () => {
    expect((await handler({ RESEND_API_KEY: "re_test" })(request(validEmployer))).status).toBe(503);
  });
});

describe("config", () => {
  it("defaults to stealth, noindex and blocked forms", () => {
    const c = getConfig({});
    expect(c.siteMode).toBe("stealth");
    expect(c.indexable).toBe(false);
    expect(c.forms.mock).toBe(false);
  });

  it("only indexes in commercial mode with a confirmed domain", () => {
    expect(getConfig({ SITE_MODE: "commercial" }).indexable).toBe(false);
    expect(getConfig({ SITE_MODE: "commercial", SITE_URL: "https://c6.example/" }).siteUrl).toBe("https://c6.example");
    expect(getConfig({ SITE_MODE: "commercial", SITE_URL: "https://c6.example" }).indexable).toBe(true);
  });

  it("ignores non-HTTPS webhook URLs", () => {
    expect(getConfig({ EMPLOYER_WEBHOOK_URL: "http://crm.example" }).forms.webhooks.employer).toBeUndefined();
  });
});
