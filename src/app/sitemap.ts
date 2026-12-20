import type { MetadataRoute } from "next";
import { getConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const c = getConfig();
  if (!c.indexable) return [];
  const lastModified = new Date();
  return ["", "/talent", "/privacy"].map((p) => ({ url: `${c.siteUrl}${p}`, lastModified, changeFrequency: p === "/privacy" ? "yearly" : "weekly", priority: p === "" ? 1 : p === "/talent" ? 0.8 : 0.3 }));
}
