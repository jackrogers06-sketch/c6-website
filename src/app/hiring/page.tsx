import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { guides } from "@/content/guides";
import { jsonLdScript } from "@/lib/structuredData";
import { getConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Hiring guides: how to hire AI-enabled talent | C6",
  description: "Practical guides for employers on hiring AI-trained GTM engineers, SDRs, RevOps, AI operations specialists, executive assistants, engineers and more.",
  alternates: { canonical: "/hiring" },
  openGraph: { title: "Hiring guides for AI-enabled teams | C6", url: "/hiring", type: "website", locale: "en_GB" },
};

export default function HiringIndex() {
  const site = getConfig().siteUrl ?? "https://withc6.com";
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Hiring guides",
    url: `${site}/hiring`,
    hasPart: guides.map((g) => ({ "@type": "Article", headline: g.title, url: `${site}/hiring/${g.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <Header home="/" />
      <main id="main" className="relative overflow-hidden">
        <div aria-hidden className="glow absolute -right-40 -top-40 h-[640px] w-[640px]" />
        <div className="container-c6 relative py-20 lg:py-28">
          <p className="eyebrow text-lime">Hiring guides</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            How to hire <span className="text-lime">AI-enabled talent.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">
            Plain-English guides for employers: what each role does, the skills to look for, how AI changes the job, and how to hire quickly.
          </p>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/hiring/${g.slug}`} className="group flex h-full flex-col rounded-3xl border border-chalk/12 bg-chalk/[0.03] p-7 transition hover:border-lime/60 hover:bg-chalk/[0.05]">
                  <span className="eyebrow text-chalk/55">{g.plain}</span>
                  <span className="mt-3 font-display text-2xl font-semibold leading-tight group-hover:text-lime">{g.title}</span>
                  <span className="mt-3 flex-1 text-chalk/70">{g.description}</span>
                  <span className="mt-6 font-display text-sm text-lime">Read the guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer home="/" />
    </>
  );
}
