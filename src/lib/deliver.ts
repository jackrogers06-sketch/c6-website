import { emailReady, getConfig, integrationStatus, type Config, type Pipeline } from "./config";
import { renderSubmissionEmail } from "./submissionEmail";

export type DeliveryResult = { ok: true; mode: "live" | "mock" } | { ok: false; reason: "blocked" | "upstream" };

/**
 * Sends a validated submission to every channel configured for it: the
 * pipeline's CRM/database webhook and/or an email to C6's inbox (Resend).
 * Employer and talent submissions go to separate webhooks so they never mix.
 * Success is reported only when at least one channel confirmed delivery.
 */
export async function deliver(
  pipeline: Pipeline,
  payload: Record<string, unknown>,
  config: Config = getConfig(),
  fetchImpl: typeof fetch = fetch,
): Promise<DeliveryResult> {
  const status = integrationStatus(pipeline, config);
  if (status === "blocked") return { ok: false, reason: "blocked" };

  if (status === "mock") {
    // Never log personal data: only the shape of what would have been sent.
    console.info(`[forms:mock] ${pipeline} submission accepted`, { fields: Object.keys(payload) });
    return { ok: true, mode: "mock" };
  }

  const submittedAt = new Date().toISOString();
  const jobs: Promise<boolean>[] = [];
  const webhook = config.forms.webhooks[pipeline];
  if (webhook) jobs.push(sendWebhook(webhook, pipeline, { pipeline, submittedAt, ...payload }, config, fetchImpl));
  if (emailReady(config)) jobs.push(sendEmail(pipeline, payload, submittedAt, config, fetchImpl));

  const results = await Promise.all(jobs);
  return results.some(Boolean) ? { ok: true, mode: "live" } : { ok: false, reason: "upstream" };
}

async function sendWebhook(url: string, pipeline: Pipeline, body: object, config: Config, fetchImpl: typeof fetch) {
  try {
    const res = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(config.forms.secret ? { Authorization: `Bearer ${config.forms.secret}` } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`[forms] ${pipeline} webhook returned ${res.status}`);
    return res.ok;
  } catch (err) {
    console.error(`[forms] ${pipeline} webhook failed`, (err as Error).name);
    return false;
  }
}

async function sendEmail(pipeline: Pipeline, payload: Record<string, unknown>, submittedAt: string, config: Config, fetchImpl: typeof fetch) {
  const { apiKey, to, from } = config.forms.email;
  const mail = renderSubmissionEmail(pipeline, payload, submittedAt);
  const replyTo = typeof payload.email === "string" ? payload.email : undefined;
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ from, to: [to], subject: mail.subject, text: mail.text, html: mail.html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`[forms] ${pipeline} email returned ${res.status}`);
    return res.ok;
  } catch (err) {
    console.error(`[forms] ${pipeline} email failed`, (err as Error).name);
    return false;
  }
}
