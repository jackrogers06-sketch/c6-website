import { getConfig, integrationStatus, type Config, type Pipeline } from "./config";

export type DeliveryResult = { ok: true; mode: "live" | "mock" } | { ok: false; reason: "blocked" | "upstream" };

/**
 * Sends a validated submission to the pipeline's CRM/database webhook.
 * Employer and talent submissions go to separate URLs so they never mix.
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

  try {
    const res = await fetchImpl(config.forms.webhooks[pipeline]!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(config.forms.secret ? { Authorization: `Bearer ${config.forms.secret}` } : {}),
      },
      body: JSON.stringify({ pipeline, submittedAt: new Date().toISOString(), ...payload }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[forms] ${pipeline} webhook returned ${res.status}`);
      return { ok: false, reason: "upstream" };
    }
    return { ok: true, mode: "live" };
  } catch (err) {
    console.error(`[forms] ${pipeline} webhook failed`, (err as Error).name);
    return { ok: false, reason: "upstream" };
  }
}
