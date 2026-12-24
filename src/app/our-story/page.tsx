import type { Metadata } from "next";
import { SitePage } from "@/components/SitePage";
import { Story } from "@/components/sections/Story";
import { getConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Our story: why C6 builds AI-trained teams in Sri Lanka | C6",
  description: "From 2,000 years of trade and the 1996 Cricket World Cup to a 175,000-strong tech workforce: why C6 believes Sri Lanka can compete on the global stage in AI and technology.",
  alternates: { canonical: "/our-story" },
  openGraph: { title: "Our story | C6", url: "/our-story", type: "article", locale: "en_GB" },
};

export default function OurStoryPage() {
  const { approved, previewDeployment } = getConfig();
  return (
    <SitePage>
      <h1 className="sr-only">Our story</h1>
      <Story showFounder={previewDeployment || approved.founderNote} isPreview={previewDeployment && !approved.founderNote} />
    </SitePage>
  );
}
