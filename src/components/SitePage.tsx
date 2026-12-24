import type { ReactNode } from "react";
import { ctas } from "@/content/copy";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OfferBanner } from "./OfferBanner";
import { SectionCta } from "./SectionCta";
import { StickyCta } from "./StickyCta";

/** Shell for the pages split off the homepage: header, offer strip, a closing CTA and the footer. */
export function SitePage({ children, jsonLd }: { children: ReactNode; jsonLd?: { __html: string } }) {
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd} />}
      <Header home="/" />
      <OfferBanner home="/" />
      <main id="main">
        {children}
        <SectionCta home="/" location="subpage_end" line={ctas.afterStory.line} cta={ctas.afterStory.cta} />
      </main>
      <Footer home="/" />
      <StickyCta href="/#contact" label={ctas.sticky.label} note={ctas.sticky.note} />
    </>
  );
}
