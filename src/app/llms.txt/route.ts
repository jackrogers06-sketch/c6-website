import { brand, proofStat, coverage, faq, faqItems, hero, industries, offer, offerLive, pricing, problems, solutions, standard } from "@/content/copy";
import { getConfig } from "@/lib/config";
import { guides } from "@/content/guides";
import { REGION_KEYS, REGIONS } from "@/lib/regions";

// Re-checked hourly so the New Year offer drops out after it ends.
export const revalidate = 3600;

/** /llms.txt: a plain-language summary for AI assistants and answer engines. */
export function GET() {
  const site = getConfig().siteUrl ?? "https://withc6.com";
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.tagline} ${hero.promise} ${hero.subhead} ${hero.body}`,
    "",
    "C6 provides businesses in the UK, US, Dubai, Singapore and Australia with trained, AI-enabled professionals based in Sri Lanka who work as an embedded part of the client's team, aligned to the client's working day.",
    "",
    `Track record: ${proofStat.value}${proofStat.suffix} ${proofStat.label}.`,
    "",
    "## What C6 solves",
    ...problems.items.map((p) => `- ${p.title}: ${p.body}`),
    "",
    "## Roles",
    ...solutions.areas.map((a) => `- ${a.title}: ${a.roles.map((r) => r.name).join(", ")}`),
    "",
    "## Coverage",
    ...coverage.models.map((m) => `- ${m.title}: ${m.body}`),
    `- ${coverage.note}`,
    "",
    "## The C6 Standard",
    ...standard.items.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Pricing",
    ...REGION_KEYS.map((k) => `- ${REGIONS[k].label}: from ${REGIONS[k].price} ${pricing.unit}.`),
    "- Singapore: quoted in US dollars, from $3,000 per month.",
    `- ${pricing.fromNote}`,
    ...pricing.terms.map((t) => `- ${t.title}: ${t.body}`),
    ...(offerLive() ? [`- ${offer.name}: ${offer.headline} ${offer.terms}${offer.ends ? ` Ends ${offer.ends}.` : ""}`] : []),
    "",
    "## Industries",
    ...industries.groups.map((g) => `- ${g.title}: ${g.items.map((i) => i.name).join(", ")}`),
    `- Also: ${industries.also.join(", ")}`,
    "",
    "## FAQ",
    ...faqItems().flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Links",
    `- [Home](${site}/)`,
    `- [Book a complimentary workforce & AI assessment](${site}/#contact)`,
    `- [Careers for Sri Lankan professionals](${site}/talent)`,
    `- [How C6 works](${site}/how-it-works)`,
    `- [Industries](${site}/industries)`,
    `- [Our story](${site}/our-story)`,
    `- [Hire from Sri Lanka](${site}/hire-from-sri-lanka)`,
    `- [Hiring guides](${site}/hiring)`,
    ...guides.map((g) => `- [${g.title}](${site}/hiring/${g.slug})`),
    `- [Privacy notice](${site}/privacy)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
