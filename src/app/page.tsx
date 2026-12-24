import { CommercialHome } from "@/components/CommercialHome";
import { StealthHome } from "@/components/StealthHome";
import { getConfig } from "@/lib/config";

// Re-rendered hourly so time-limited offers end on time.
export const revalidate = 3600;

export default function Home() {
  return getConfig().siteMode === "commercial" ? <CommercialHome isPreview={false} /> : <StealthHome />;
}
