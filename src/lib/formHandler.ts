import { getConfig, type Config, type Pipeline } from "./config";
import { deliver } from "./deliver";
import { createRateLimiter } from "./rateLimit";
import { pickUtm, validateInterest, type Result } from "./validation";

const MAX_BODY_BYTES = 16_000;
/** Submissions faster than this after the form rendered are treated as bots. */
const MIN_FILL_MS = 2_500;

type Validator = (input: Record<string, unknown>) => Result<object>;

const json = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export function createFormHandler(
  pipeline: Pipeline,
  validate: Validator,
  deps: {
    config?: () => Config;
    limiter?: ReturnType<typeof createRateLimiter>;
    fetchImpl?: typeof fetch;
    now?: () => number;
  } = {},
) {
  const limiter = deps.limiter ?? createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });
  const now = deps.now ?? Date.now;

  return async function POST(req: Request): Promise<Response> {
    const config = (deps.config ?? getConfig)();

    // Same-origin only (basic CSRF protection for a JSON endpoint).
    const origin = req.headers.get("origin");
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (origin && host && new URL(origin).host !== host) {
      return json(403, { ok: false, message: "Forbidden." });
    }

    if (!req.headers.get("content-type")?.includes("application/json")) {
      return json(415, { ok: false, message: "Unsupported content type." });
    }

    const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
    const rl = limiter(`${pipeline}:${ip}`, now());
    if (!rl.allowed) {
      return json(429, { ok: false, message: "Too many submissions. Please try again later." }, {
        "Retry-After": String(rl.retryAfterSec),
      });
    }

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, message: "Submission too large." });

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    } catch {
      return json(400, { ok: false, message: "Invalid request." });
    }

    // Spam traps: hidden honeypot field and minimum fill time. Bots get a
    // generic success so they learn nothing; nothing is stored or sent.
    const startedAt = Number(body._t);
    if ((typeof body.company_url_confirm === "string" && body.company_url_confirm !== "") ||
        !Number.isFinite(startedAt) || now() - startedAt < MIN_FILL_MS) {
      return json(200, { ok: true });
    }

    const result = body.kind === "interest" ? validateInterest(body, pipeline) : validate(body);
    if (!result.ok) {
      return json(422, { ok: false, message: "Please check the highlighted fields.", errors: result.errors });
    }

    const delivery = await deliver(pipeline, { ...result.data, utm: pickUtm(body.utm) }, config, deps.fetchImpl);
    if (!delivery.ok) {
      return delivery.reason === "blocked"
        ? json(503, { ok: false, message: "We're not accepting submissions online just yet." })
        : json(502, { ok: false, message: "Something went wrong on our side. Please try again in a few minutes." });
    }

    return json(200, { ok: true, ...(pipeline === "employer" && config.bookingUrl ? { bookingUrl: config.bookingUrl } : {}) });
  };
}
