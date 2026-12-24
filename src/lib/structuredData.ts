import { REGION_KEYS, REGIONS } from "./regions";
import { brand, faqItems, homeFaqItems, founder, hero, industries, offer, offerLive, pricing, seo, solutions } from "@/content/copy";

/**
 * schema.org JSON-LD for search engines and AI answer engines. Built only from
 * published copy, so it never says more than the page does.
 */
export function homeJsonLd(siteUrl = "https://withc6.com") {
  const org = `${siteUrl}/#organization`;
  const roles = solutions.areas.flatMap((a) => a.roles.map((r) => r.name));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: brand.name,
        alternateName: "C6 Talent",
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        slogan: brand.tagline,
        description: seo.description,
        founder: { "@type": "Person", name: founder.signature, jobTitle: founder.role },
        areaServed: [...REGION_KEYS.map((k) => ({ "@type": "Place", name: REGIONS[k].label })), { "@type": "Place", name: "Singapore" }],
        knowsAbout: ["AI-enabled talent", "Offshore staffing", "Global teams", "Sri Lanka talent", "AI training", ...roles],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "C6",
        description: hero.body,
        publisher: { "@id": org },
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${siteUrl}/#c6-talent`,
        name: "C6 Talent",
        serviceType: "AI-enabled remote professionals embedded in UK teams",
        description: `${hero.subhead} ${hero.body}`,
        provider: { "@id": org },
        audience: { "@type": "BusinessAudience", name: industries.groups.flatMap((g) => g.items.map((i) => i.name)).join(", ") },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Roles",
          itemListElement: roles.map((r) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: r } })),
        },
        areaServed: [...REGION_KEYS.map((k) => ({ "@type": "Place", name: REGIONS[k].label })), { "@type": "Place", name: "Singapore" }],
        offers: REGION_KEYS.map((k) => ({
          "@type": "Offer",
          areaServed: { "@type": "Place", name: REGIONS[k].label },
          description: `From ${REGIONS[k].price} ${pricing.unit}. ${pricing.terms.map((t) => t.title).join(", ")}.${offerLive() ? ` ${offer.name}: ${offer.headline.toLowerCase().replace(/\.$/, "")}, ${offer.terms.charAt(0).toLowerCase()}${offer.terms.slice(1)} Ends ${offer.ends}.` : ""}`,
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: REGIONS[k].amount, priceCurrency: REGIONS[k].currency, unitText: "month" },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: homeFaqItems().map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** Renders JSON-LD safely (escapes "<" so content can't close the script tag). */
export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/** FAQPage JSON-LD for the full FAQ on /how-it-works. */
export function faqJsonLd(siteUrl = "https://withc6.com") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/how-it-works#faq`,
    mainEntity: faqItems().map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
