import type { Metadata } from "next";
import { CommercialHome } from "@/components/CommercialHome";

// Access-controlled by src/proxy.ts while SITE_MODE=stealth.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Preview() {
  return <CommercialHome isPreview />;
}
