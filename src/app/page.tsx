import { CommercialHome } from "@/components/CommercialHome";
import { StealthHome } from "@/components/StealthHome";
import { getConfig } from "@/lib/config";

export default function Home() {
  return getConfig().siteMode === "commercial" ? <CommercialHome isPreview={false} /> : <StealthHome />;
}
