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

/**
 * Site mode. An explicit SITE_MODE always wins. A Vercel preview deployment
 * (a branch push) with no SITE_MODE shows the commercial site, so changes can
 * be reviewed before they are promoted to production.
 */
export function resolveSiteMode(env: Env): SiteMode {
  const explicit = env.SITE_MODE?.trim().toLowerCase();
  if (explicit === "commercial") return "commercial";
  if (explicit === "stealth") return "stealth";
  return isPreviewDeployment(env) ? "commercial" : "stealth";
}

/** True on a Vercel preview (non-production) deployment. */
export function isPreviewDeployment(env: Env): boolean {
  return env.VERCEL_ENV?.trim().toLowerCase() === "preview" || flag(env.PREVIEW_DEPLOYMENT);
}

export function getConfig(env: Env = process.env) {
  const siteMode = resolveSiteMode(env);
  const previewDeployment = isPreviewDeployment(env);
  const siteUrl = httpsUrl(env.SITE_URL)?.replace(/\/$/, "");
  return {
    siteMode,
    siteUrl,
    /** Preview deployments show content awaiting approval, tagged, and are never indexed. */
    previewDeployment,
    /** Only index the production site once it is commercial and the domain is confirmed. */
    indexable: siteMode === "commercial" && !!siteUrl && !previewDeployment,
    preview: {
      username: str(env.PREVIEW_USERNAME),
      password: str(env.PREVIEW_PASSWORD),
    },
    // Jack approved everything for launch on 20 Dec 2026 ("launch full, don't
    // hide anything"). An env var set to "false" can still withdraw an item.
    approved: {
      proofStrip: env.APPROVED_PROOF_STRIP?.trim().toLowerCase() !== "false",
      founderNote: env.APPROVED_FOUNDER_NOTE?.trim().toLowerCase() !== "false",
      /** The C6 Standard and the operational-oversight commitments. */
      delivery: env.APPROVED_DELIVERY?.trim().toLowerCase() !== "false",
    },
    forms: {
      mock: flag(env.FORMS_MOCK),
      webhooks: {
        employer: httpsUrl(env.EMPLOYER_WEBHOOK_URL),
        talent: httpsUrl(env.TALENT_WEBHOOK_URL),
      } as Record<Pipeline, string | undefined>,
      secret: str(env.WEBHOOK_SECRET),
    },
    /** Typeform form IDs (or share links) for the hiring and talent forms. When set, they replace the built-in forms. */
    typeform: {
      // C6's published forms (24 Dec 2026). Set the env var to "off" to fall back to the built-in form.
      employer: env.TYPEFORM_EMPLOYER_FORM?.trim() === "off" ? undefined : typeformId(env.TYPEFORM_EMPLOYER_FORM) ?? "FCFSh8OU",
      talent: env.TYPEFORM_TALENT_FORM?.trim() === "off" ? undefined : typeformId(env.TYPEFORM_TALENT_FORM) ?? "PJPKbyCY",
    } as Record<Pipeline, string | undefined>,
    bookingUrl: httpsUrl(env.BOOKING_URL),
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

/** Accepts a Typeform ID ("AbC123xy") or a share link (https://x.typeform.com/to/AbC123xy). */
export function typeformId(v: string | undefined): string | undefined {
  const raw = v?.trim();
  if (!raw) return undefined;
  const id = raw.match(/typeform\.com\/to\/([A-Za-z0-9]+)/)?.[1] ?? raw;
  return /^[A-Za-z0-9]{4,32}$/.test(id) ? id : undefined;
}
