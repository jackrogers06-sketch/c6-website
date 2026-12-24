import { getConfig } from "@/lib/config";
import { homeJsonLd, jsonLdScript } from "@/lib/structuredData";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OfferBanner } from "./OfferBanner";
import { AlumniLogos } from "./sections/AlumniLogos";
import { Approach } from "./sections/Approach";
import { AssessmentCta } from "./sections/AssessmentCta";
import { Calculator } from "./sections/Calculator";
import { Contact } from "./sections/Contact";
import { Coverage } from "./sections/Coverage";
import { Faq } from "./sections/Faq";
import { Hero } from "./sections/Hero";
import { Industries } from "./sections/Industries";
import { Intelligence } from "./sections/Intelligence";
import { Pricing } from "./sections/Pricing";
import { Profiles } from "./sections/Profiles";
import { Scenarios } from "./sections/Scenarios";
import { CaseStudy } from "./sections/CaseStudy";
import { Solutions } from "./sections/Solutions";
import { Story } from "./sections/Story";
import { Blockers } from "./sections/Blockers";
import { Readiness } from "./sections/Readiness";
import { RiskReversal } from "./sections/RiskReversal";
import { SectionCta } from "./SectionCta";
import { StickyCta } from "./StickyCta";
import { RoiPrompt } from "./RoiPrompt";
import { Spotlight } from "./Spotlight";
import { ctas } from "@/content/copy";

/**
 * The single scrollable employer landing page, in the order set by the
 * C6 Website Update Brief (Dec 2026). `isPreview` is the /preview route (stealth
 * mode); a Vercel preview deployment also shows content awaiting approval, tagged.
 */
export function CommercialHome({ isPreview }: { isPreview: boolean }) {
  const { approved, previewDeployment, siteUrl } = getConfig();
  const home = isPreview ? "/preview" : "/";
  const drafts = isPreview || previewDeployment;
  return (
    <>
      {isPreview && <PreviewBanner />}
      {!isPreview && previewDeployment && <PreviewBanner text="Preview deployment. Not the live site. Tagged items are hidden in production until approved." />}
      {!isPreview && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(homeJsonLd(siteUrl))} />}
      <Header home={home} />
      <OfferBanner home={home} />
      <main id="main">
        <Hero home={home} />
        <AlumniLogos showStat={drafts || approved.proofStrip} tagStat={drafts && !approved.proofStrip} />
        <Blockers />
        <Solutions home={home} />
        <AssessmentCta home={home} location="after_solutions" />
        <Coverage />
        <SectionCta home={home} location="after_coverage" {...ctas.afterCoverage} />
        <Intelligence />
        <Readiness home={home} />
        <Approach showDelivery={drafts || approved.delivery} tagDelivery={drafts && !approved.delivery} />
        <Profiles />
        <SectionCta home={home} location="after_profiles" {...ctas.afterProfiles} />
        <Pricing home={home} />
        <Calculator home={home} />
        <Industries />
        <CaseStudy />
        <Scenarios />
        <SectionCta home={home} location="after_scenarios" {...ctas.afterScenarios} />
        <Story showFounder={drafts || approved.founderNote} isPreview={drafts && !approved.founderNote} />
        <SectionCta home={home} location="after_story" {...ctas.afterStory} />
        <Faq />
        <SectionCta home={home} location="after_faq" {...ctas.afterFaq} />
        <RiskReversal home={home} />
        <Contact />
      </main>
      <Footer home={home} />
      <StickyCta href={`${home}#contact`} label={ctas.sticky.label} note={ctas.sticky.note} />
      <RoiPrompt home={home} />
      <Spotlight />
    </>
  );
}

export function PreviewBanner({ text = "Private preview of the commercial site. Not public." }: { text?: string }) {
  return (
    <div className="bg-lime px-4 py-2 text-center font-display text-xs font-medium uppercase tracking-[0.18em] text-black">
      {text}
    </div>
  );
}
