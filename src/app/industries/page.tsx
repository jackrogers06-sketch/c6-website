import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SitePage } from "@/components/SitePage";
import { Industries } from "@/components/sections/Industries";
import { Scenarios } from "@/components/sections/Scenarios";

export const metadata: Metadata = {
  title: "Industries: AI-trained talent for tech and traditional businesses | C6",
  description: "C6 places AI-trained professionals from Sri Lanka in SaaS, fintech, cyber security and education, and helps healthcare, manufacturing, construction, agriculture and logistics businesses go digital.",
  alternates: { canonical: "/industries" },
  openGraph: { title: "Industries we serve | C6", url: "/industries", type: "website", locale: "en_GB" },
};

export default function IndustriesPage() {
  return (
    <SitePage>
      <PageIntro
        eyebrow="Industries"
        title="Intelligence belongs in every industry."
        body="Where C6 professionals fit in tech and traditional businesses, with example set-ups for typical situations."
      />
      <Industries />
      <Scenarios />
    </SitePage>
  );
}
