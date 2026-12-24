import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { REGIONS, REGION_KEYS } from "@/lib/regions";
import { guideBySlug, guides, GUIDES_UPDATED } from "@/content/guides";
import { getConfig } from "@/lib/config";
import { jsonLdScript } from "@/lib/structuredData";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return {
    title: `${g.title} | C6`,
    description: g.description,
    alternates: { canonical: `/hiring/${g.slug}` },
    openGraph: { title: g.title, description: g.description, url: `/hiring/${g.slug}`, type: "article", locale: "en_GB", publishedTime: GUIDES_UPDATED },
  };
}

function List({ items, mark = "✓" }: { items: string[]; mark?: string }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-lg leading-snug text-chalk/85">
          <span aria-hidden className="mt-0.5 text-lime">{mark}</span>{i}
        </li>
      ))}
    </ul>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const site = getConfig().siteUrl ?? "https://withc6.com";
  const url = `${site}/hiring/${g.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.title,
        description: g.description,
        url,
        datePublished: GUIDES_UPDATED,
        dateModified: GUIDES_UPDATED,
        author: { "@type": "Organization", name: "C6", url: site },
        publisher: { "@id": `${site}/#organization` },
        about: { "@type": "Occupation", name: g.plain },
        inLanguage: "en-GB",
      },
      { "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site },
          { "@type": "ListItem", position: 2, name: "Hiring guides", item: `${site}/hiring` },
          { "@type": "ListItem", position: 3, name: g.role, item: url },
        ],
      },
    ],
  };
  const others = guides.filter((o) => o.slug !== g.slug).slice(0, 6);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <Header home="/" />
      <main id="main" className="relative overflow-hidden">
        <div aria-hidden className="glow absolute -right-40 -top-40 h-[640px] w-[640px]" />
        <article className="container-c6 relative max-w-4xl py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-chalk/55">
            <Link href="/" className="hover:text-lime">Home</Link> / <Link href="/hiring" className="hover:text-lime">Hiring guides</Link> / <span>{g.role}</span>
          </nav>
          <p className="eyebrow mt-10 text-lime">{g.plain} · Hiring guide</p>
          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1] tracking-[-0.035em]">{g.title}</h1>
          <p className="mt-8 text-xl leading-relaxed text-chalk/80">{g.intro}</p>

          <h2 className="mt-14 text-3xl font-semibold">What the role involves</h2>
          <List items={g.does} />

          <h2 className="mt-14 text-3xl font-semibold">Skills to look for</h2>
          <List items={g.skills} />

          <h2 className="mt-14 text-3xl font-semibold">How AI changes the role</h2>
          <List items={g.aiEdge} mark="→" />

          <h2 className="mt-14 text-3xl font-semibold">Signs you need one</h2>
          <List items={g.signs} mark="•" />

          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-lime/40 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl font-semibold">Get a shortlist of assessed, AI-trained candidates in 24 hours.</p>
            <Link href="/#contact" className="btn-lime shrink-0">Book free assessment →</Link>
          </div>

          <h2 className="mt-14 text-3xl font-semibold">What it costs with C6</h2>
          <p className="mt-5 text-lg leading-relaxed text-chalk/85">
            An AI-trained {g.plain.toLowerCase()} through C6 starts from{" "}
            {REGION_KEYS.map((k, i) => (
              <span key={k}>{i ? (i === REGION_KEYS.length - 1 ? " or " : ", ") : ""}<strong className="text-chalk">{REGIONS[k].price}</strong> a month in {k === "uk" ? "the UK" : k === "us" ? "the US" : REGIONS[k].label}</span>
            ))}
            , depending on seniority. That covers recruitment, contracts, payroll, onboarding and ongoing Institute of Sales Professionals (ISP) and CPD-accredited AI training, with a 3-month pilot and a 6-month replacement guarantee.
            {" "}<Link href="/how-it-works#calculator" className="text-lime underline underline-offset-4">Compare it with your current cost per hire</Link>.
          </p>

          <h2 className="mt-14 text-3xl font-semibold">How C6 helps</h2>
          <p className="mt-5 text-lg leading-relaxed text-chalk/85">
            Every C6 professional is assessed against the C6 Standard (communication, intelligence, adaptability, AI fluency, ownership, and role mastery). We send a shortlist within 24 hours, train your hire on your tools and AI policies, and most start within about 2 weeks, working your business hours.
          </p>

          <h2 className="mt-14 text-3xl font-semibold">Frequently asked questions</h2>
          <div className="mt-5 divide-y divide-chalk/10 border-y border-chalk/10">
            {g.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-display text-xl font-medium">{f.q}</h3>
                <p className="mt-3 text-lg leading-relaxed text-chalk/75">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-6 rounded-3xl bg-lime p-8 text-black sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="font-display text-2xl font-semibold sm:text-3xl">Ready to hire your next {g.plain.toLowerCase()}?</p>
            <Link href="/#contact" className="btn-ink shrink-0">Book free assessment →</Link>
          </div>

          <h2 className="mt-16 eyebrow text-chalk/60">More hiring guides</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/hiring/${o.slug}`} className="block rounded-2xl border border-chalk/12 p-5 font-display text-lg hover:border-lime/60 hover:text-lime">{o.title}</Link></li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-chalk/50">Updated {new Date(GUIDES_UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</p>
        </article>
      </main>
      <Footer home="/" />
    </>
  );
}
