import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SitePage } from "@/components/SitePage";
import { Approach } from "@/components/sections/Approach";
import { Calculator } from "@/components/sections/Calculator";
import { Coverage } from "@/components/sections/Coverage";
import { Faq } from "@/components/sections/Faq";
import { Intelligence } from "@/components/sections/Intelligence";
import { getConfig } from "@/lib/config";
import { faqJsonLd, jsonLdScript } from "@/lib/structuredData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "How C6 works: assessment, AI training, coverage and pricing | C6",
  description: "How C6 assesses, trains and manages AI-trained professionals in Sri Lanka, the AI tools they use, coverage across time zones, an ROI calculator and answers to common questions.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How C6 works | C6", url: "/how-it-works", type: "website", locale: "en_GB" },
};

export default function HowItWorksPage() {
  const { approved, previewDeployment, siteUrl } = getConfig();
  return (
    <SitePage jsonLd={jsonLdScript(faqJsonLd(siteUrl ?? "https://withc6.com"))}>
      <PageIntro
        eyebrow="How it works"
        title="How C6 works."
        body="How we assess, train and manage every C6 professional, the AI tools they use, how coverage works across time zones, and what you could save."
      />
      <Approach showDelivery={previewDeployment || approved.delivery} tagDelivery={previewDeployment && !approved.delivery} />
      <Coverage />
      <Intelligence />
      <Calculator home="/" />
      <Faq />
    </SitePage>
  );
}
