import type { Metadata } from "next";
import { PreviewBanner } from "@/components/CommercialHome";
import { Footer } from "@/components/Footer";
import { TalentForm } from "@/components/forms/TalentForm";
import { Header } from "@/components/Header";
import { talent } from "@/content/copy";
import { getConfig, integrationStatus } from "@/lib/config";

export const metadata: Metadata = {
  title: "Careers | C6 — Your talent deserves a global stage",
  description: "Join C6’s selective network of ambitious Sri Lankan professionals building AI-enabled, international careers.",
  alternates: { canonical: "/talent" },
};

export default function TalentPage() {
  const isPreview = getConfig().siteMode === "stealth";
  const home = isPreview ? "/preview" : "/";
  return (
    <>
      {isPreview && <PreviewBanner />}
      <Header home={home} />
      <main id="main">
        <section aria-labelledby="talent-title" className="relative overflow-hidden">
          <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_65%)]" />
          <div className="container-c6 relative grid gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-12 lg:pb-24">
            <div className="lg:col-span-9 motion-safe:animate-rise">
              <p className="eyebrow text-lime">{talent.eyebrow}</p>
              <h1 id="talent-title" className="mt-6 text-[clamp(2.75rem,7.5vw,6.5rem)] font-semibold leading-[0.95]">
                Your talent deserves a <span className="text-lime">global stage.</span>
              </h1>
              <p className="mt-8 font-display text-2xl leading-snug sm:text-3xl">{talent.subhead}</p>
              <a href="#apply" className="btn-lime mt-10">{talent.cta} <span aria-hidden>↓</span></a>
            </div>
          </div>
        </section>

        <section aria-label="About the C6 talent network" className="on-light bg-chalk text-ink">
          <div className="container-c6 grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
            <div className="space-y-6 text-lg leading-relaxed text-ink/85 lg:col-span-6">
              {talent.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
              <div>
                <h2 className="eyebrow text-ink/70">{talent.qualitiesIntro}</h2>
                <ul className="mt-5 space-y-2 font-display text-lg">
                  {talent.qualities.map((q) => (
                    <li key={q} className="flex items-center gap-3"><span aria-hidden className="h-2 w-2 bg-ink" />{q}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="eyebrow text-ink/70">{talent.processIntro}</h2>
                <ol className="mt-5 space-y-3 text-base">
                  {talent.process.map((p, i) => (
                    <li key={p} className="flex gap-3"><span className="font-display text-ink/60">0{i + 1}</span>{p}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="apply" aria-labelledby="apply-title">
          <div className="container-c6 grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-4">
              <h2 id="apply-title" className="text-4xl font-semibold leading-[1.02] sm:text-5xl">{talent.cta}.</h2>
              <p className="mt-5 text-chalk/75">It takes about five minutes. We only ask for what we need at this stage.</p>
            </div>
            <div className="lg:col-span-8">
              <TalentForm status={integrationStatus("talent")} copy={{ submit: talent.submit, success: talent.success, disclaimer: talent.disclaimer }} />
            </div>
          </div>
        </section>
      </main>
      <Footer home={home} />
    </>
  );
}
