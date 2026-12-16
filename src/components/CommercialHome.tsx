import { getConfig } from "@/lib/config";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Approach } from "./sections/Approach";
import { Contact } from "./sections/Contact";
import { Credibility } from "./sections/Credibility";
import { Hero } from "./sections/Hero";
import { Solutions } from "./sections/Solutions";
import { Story } from "./sections/Story";
import { WhoWeServe } from "./sections/WhoWeServe";

/**
 * The single scrollable employer landing page. Sections are self-contained so
 * future pages (/solutions, /about, /why-sri-lanka…) can reuse them.
 */
export function CommercialHome({ isPreview }: { isPreview: boolean }) {
  const { approved } = getConfig();
  const home = isPreview ? "/preview" : "/";
  return (
    <>
      {isPreview && <PreviewBanner />}
      <Header home={home} />
      <main id="main">
        <Hero home={home} />
        <Credibility showProof={isPreview || approved.proofStrip} isPreview={isPreview && !approved.proofStrip} />
        <Solutions home={home} />
        <Approach home={home} />
        <WhoWeServe />
        <Story showFounder={isPreview || approved.founderNote} isPreview={isPreview && !approved.founderNote} />
        <Contact />
      </main>
      <Footer home={home} />
    </>
  );
}

export function PreviewBanner() {
  return (
    <div className="bg-lime px-4 py-2 text-center font-display text-xs font-medium uppercase tracking-[0.18em] text-black">
      Private preview of the commercial site. Not public.
    </div>
  );
}
