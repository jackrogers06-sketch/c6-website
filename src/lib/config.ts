/**
 * Server-side configuration, read from environment variables.
 * Never import this from a "use client" component: it can see secrets.
 */
export type SiteMode = "stealth" | "commercial";
export type Pipeline = "employer" | "talent";
export type IntegrationStatus = "live" | "mock" | "blocked";

type Env = Record<string, string | undefined>;

const flag = (v: string | undefined) => v?.trim().toLowerCase() === "true";
const str = (v: string | undefined) => (v && v.trim() !== "" ? v.trim() : undefined);

function httpsUrl(v: string | undefined): string | undefined {
  const s = str(v);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.hostname === "localhost" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function getConfig(env: Env = process.env) {
  const siteMode: SiteMode = env.SITE_MODE?.trim().toLowerCase() === "commercial" ? "commercial" : "stealth";
  const siteUrl = httpsUrl(env.SITE_URL)?.replace(/\/$/, "");
  return {
    siteMode,
    siteUrl,
    /** Only index the site once it is commercial and the domain is confirmed. */
    indexable: siteMode === "commercial" && !!siteUrl,
    preview: {
      username: str(env.PREVIEW_USERNAME),
      password: str(env.PREVIEW_PASSWORD),
    },
    approved: {
      proofStrip: flag(env.APPROVED_PROOF_STRIP),
      founderNote: flag(env.APPROVED_FOUNDER_NOTE),
    },
    forms: {
      mock: flag(env.FORMS_MOCK),
      webhooks: {
        employer: httpsUrl(env.EMPLOYER_WEBHOOK_URL),
        talent: httpsUrl(env.TALENT_WEBHOOK_URL),
      } as Record<Pipeline, string | undefined>,
      secret: str(env.WEBHOOK_SECRET),
    },
    bookingUrl: httpsUrl(env.BOOKING_URL),
    entrTechUrl: httpsUrl(env.ENTR_TECH_URL),
    contactEmail: str(env.CONTACT_EMAIL),
    legalEntityName: str(env.LEGAL_ENTITY_NAME),
    legalEntityDetails: str(env.LEGAL_ENTITY_DETAILS),
  };
}

export type Config = ReturnType<typeof getConfig>;

export function integrationStatus(pipeline: Pipeline, config: Config = getConfig()): IntegrationStatus {
  if (config.forms.webhooks[pipeline]) return "live";
  if (config.forms.mock) return "mock";
  return "blocked";
}
