import type { MetadataRoute } from "next";
import { getConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const c = getConfig();
  if (!c.indexable) return [];
  return ["", "/talent", "/privacy"].map((p) => ({ url: `${c.siteUrl}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
