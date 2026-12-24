import { getConfig } from "@/lib/config";
import { homeJsonLd, jsonLdScript } from "@/lib/structuredData";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OfferBanner } from "./OfferBanner";
import { AlumniLogos } from "./sections/AlumniLogos";
import { Contact } from "./sections/Contact";
import { Faq } from "./sections/Faq";
import { Hero } from "./sections/Hero";
import { Pricing } from "./sections/Pricing";
import { Profiles } from "./sections/Profiles";
import { CaseStudy } from "./sections/CaseStudy";
import { HowItWorksTeaser, IndustriesTeaser, StoryTeaser } from "./sections/Teasers";
import { Solutions } from "./sections/Solutions";
import { Blockers } from "./sections/Blockers";
import { Readiness } from "./sections/Readiness";
import { RiskReversal } from "./sections/RiskReversal";
import { StickyCta } from "./StickyCta";
import { RoiPrompt } from "./RoiPrompt";
import { Spotlight } from "./Spotlight";
import { ctas, homeFaqItems } from "@/content/copy";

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
        <CaseStudy />
        <Profiles />
        <Pricing home={home} />
        <Readiness home={home} />
        <HowItWorksTeaser />
        <IndustriesTeaser />
        <StoryTeaser />
        <Faq items={homeFaqItems()} moreHref="/how-it-works#faq" />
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
