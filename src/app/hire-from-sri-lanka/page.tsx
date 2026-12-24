import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NetworkGlobe } from "@/components/Globe";
import { lankaFacts, pricing, solutions } from "@/content/copy";
import { guides } from "@/content/guides";
import { getConfig } from "@/lib/config";
import { REGION_KEYS, REGIONS } from "@/lib/regions";
import { jsonLdScript } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Hire from Sri Lanka: AI-trained remote talent for UK, US, Dubai, Singapore and Australia | C6",
  description: "Why businesses hire remote talent from Sri Lanka: 97.4% literacy, 175,000 tech professionals, English-speaking, Commonwealth ties and time zones that suit the UK, Middle East and APAC. Hire AI-trained professionals with C6.",
  alternates: { canonical: "/hire-from-sri-lanka" },
  openGraph: { title: "Hire AI-trained remote talent from Sri Lanka | C6", url: "/hire-from-sri-lanka", type: "article", locale: "en_GB" },
};

const zones = [
  { city: "London", gap: "4h 30m to 5h 30m ahead", fit: "Full UK-day alignment, early coverage or follow-the-sun handovers." },
  { city: "Dubai", gap: "1h 30m ahead", fit: "Almost identical working days." },
  { city: "Singapore", gap: "2h 30m behind", fit: "Most of the working day overlaps." },
  { city: "Sydney", gap: "4h 30m to 5h 30m behind", fit: "Afternoon overlap, plus work done while you sleep." },
  { city: "New York", gap: "9h 30m to 10h 30m ahead", fit: "Work completed overnight, ready for your morning." },
];

const faqs = [
  { q: "Why hire remote talent from Sri Lanka?", a: "Sri Lanka combines 97.4% literacy (2024 census), around 175,000 IT and business-services professionals and about 17,000 new tech graduates a year (SLASSCOM), with widely used business English and Commonwealth ties to the UK. Its time zone suits the UK, Europe, the Middle East, Singapore and Australia." },
  { q: "How much does it cost to hire from Sri Lanka with C6?", a: `C6 professionals start from ${REGION_KEYS.map((k) => `${REGIONS[k].price} (${REGIONS[k].label})`).join(", ")} a month, covering recruitment, contracts, payroll, onboarding and Institute of Sales Professionals (ISP) and CPD-accredited AI training. Singapore is quoted in US dollars.` },
  { q: "Who handles contracts and payroll in Sri Lanka?", a: "C6 handles contracts, payroll and local compliance in Sri Lanka. Your professional works as part of your team, day to day." },
  { q: "How quickly can I hire someone from Sri Lanka?", a: "C6 sends a pre-assessed shortlist within 24 hours, and most hires start within about 2 weeks, with a 3-month low-risk pilot and a 6-month replacement guarantee." },
];

export default function HireFromSriLanka() {
  const site = getConfig().siteUrl ?? "https://withc6.com";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: "Hire from Sri Lanka", description: metadata.description, url: `${site}/hire-from-sri-lanka`, author: { "@type": "Organization", name: "C6" }, publisher: { "@id": `${site}/#organization` }, inLanguage: "en-GB", dateModified: "2026-12-20" },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  const roles = solutions.areas.flatMap((a) => a.roles);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <Header home="/" />
      <main id="main" className="relative overflow-hidden">
        <section className="relative">
          <div aria-hidden className="glow absolute -right-40 -top-40 h-[720px] w-[720px]" />
          <div className="container-c6 relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7">
              <p className="eyebrow text-lime">Hire from Sri Lanka</p>
              <h1 className="mt-6 text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
                AI-trained talent from <span className="text-lime">Sri Lanka.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-chalk/80">
                Highly literate, English-speaking professionals with Commonwealth ties to the UK, trained in AI and fully managed by C6, working your business hours from Colombo.
              </p>
              <Link href="/#contact" className="btn-lime mt-10">Book free assessment →</Link>
            </div>
            <div className="mx-auto w-full max-w-md lg:col-span-5">
              <NetworkGlobe label="Globe showing routes from Colombo to London, New York, Dubai, Singapore and Sydney" />
            </div>
          </div>
        </section>

        <section className="border-t border-chalk/10">
          <div className="container-c6 py-20">
            <h2 className="text-4xl font-semibold sm:text-5xl">Why Sri Lanka</h2>
            <p className="mt-6 max-w-3xl text-lg text-chalk/80">{lankaFacts.ties}</p>
            <dl className="mt-12 grid gap-10 sm:grid-cols-3">
              {lankaFacts.items.map((f) => (
                <div key={f.value}>
                  <dt className="font-display text-6xl font-semibold tracking-[-0.04em] text-lime">{f.value}</dt>
                  <dd className="mt-3 text-chalk/80">{f.label}<a href={f.href} target="_blank" rel="noopener" className="mt-1 block text-xs text-chalk/50 underline underline-offset-4">{f.source}</a></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="on-light bg-chalk text-ink">
          <div className="container-c6 py-20">
            <h2 className="text-4xl font-semibold sm:text-5xl">A time zone that works for you</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink/75">Sri Lanka is UTC+5:30 all year. Here’s how it lines up with the markets we serve.</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {zones.map((z) => (
                <li key={z.city} className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-44px_rgb(16_24_32/0.5)]">
                  <p className="font-display text-2xl font-semibold">{z.city}</p>
                  <p className="mt-2 font-display text-sm text-ink/60">Colombo is {z.gap}</p>
                  <p className="mt-3 text-ink/80">{z.fit}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="container-c6 py-20">
            <h2 className="text-4xl font-semibold sm:text-5xl">Roles you can hire</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roles.map((r) => {
                const g = guides.find((x) => x.role === r.name);
                return (
                  <li key={r.name}>
                    <Link href={g ? `/hiring/${g.slug}` : "/#solutions"} className="block h-full rounded-2xl border border-chalk/12 p-5 hover:border-lime/60">
                      <span className="font-display text-xl font-semibold">{r.name}</span>
                      <span className="mt-1 block text-sm text-chalk/65">{r.line}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="border-t border-chalk/10">
          <div className="container-c6 grid gap-10 py-20 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-semibold sm:text-5xl">Pricing</h2>
              <p className="mt-4 text-lg text-chalk/80">{pricing.intro}</p>
              <ul className="mt-6 space-y-2">
                {REGION_KEYS.map((k) => <li key={k} className="flex justify-between border-b border-chalk/10 py-2"><span>{REGIONS[k].label}</span><span className="font-display font-semibold text-lime">from {REGIONS[k].price}/month</span></li>)}
                <li className="flex justify-between border-b border-chalk/10 py-2"><span>Singapore</span><span className="font-display font-semibold text-lime">quoted in USD</span></li>
              </ul>
            </div>
            <div>
              <h2 className="text-4xl font-semibold sm:text-5xl">Questions</h2>
              <div className="mt-6 divide-y divide-chalk/10 border-y border-chalk/10">
                {faqs.map((f) => (
                  <div key={f.q} className="py-5"><h3 className="font-display text-lg font-medium">{f.q}</h3><p className="mt-2 text-chalk/75">{f.a}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="on-light bg-lime text-black">
          <div className="container-c6 flex flex-col gap-6 py-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-3xl font-semibold">Ready to build your Sri Lanka team?</p>
            <Link href="/#contact" className="btn-ink">Book free assessment →</Link>
          </div>
        </section>
      </main>
      <Footer home="/" />
    </>
  );
}
