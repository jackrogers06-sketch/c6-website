import { getConfig } from "@/lib/config";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { AlumniLogos } from "./sections/AlumniLogos";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Hiring } from "./sections/Hiring";
import { Solutions } from "./sections/Solutions";
import { Story } from "./sections/Story";
import { Support } from "./sections/Support";
import { WhyName } from "./sections/WhyName";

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
        {/* Order follows the updated page design (Dec 2026). Roles, story and the
            enquiry form are kept from the earlier build. Credibility, Approach and
            WhoWeServe sections remain in the codebase for later pages. */}
        <Hero home={home} />
        <AlumniLogos />
        <Hiring isPreview={isPreview} />
        <Solutions home={home} />
        <Support />
        <WhyName />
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
