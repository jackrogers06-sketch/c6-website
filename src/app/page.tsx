import { CommercialHome } from "@/components/CommercialHome";
import { StealthHome } from "@/components/StealthHome";
import type { Metadata } from "next";
import { getConfig } from "@/lib/config";
import { seo } from "@/content/copy";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  openGraph: { type: "website", siteName: "C6", title: seo.home.shareTitle, description: seo.home.shareDescription, locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image", title: seo.home.shareTitle, description: seo.home.shareDescription },
};

// Re-rendered hourly so time-limited offers end on time.
export const revalidate = 3600;

export default function Home() {
  return getConfig().siteMode === "commercial" ? <CommercialHome isPreview={false} /> : <StealthHome />;
}
