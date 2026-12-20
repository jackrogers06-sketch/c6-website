import type { MetadataRoute } from "next";
import { getConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const c = getConfig();
  if (!c.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  const disallow = ["/api/", "/preview"];
  // AI search and answer engines are welcome (GEO): name them explicitly.
  const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...aiBots.map((userAgent) => ({ userAgent, allow: "/", disallow }))],
    sitemap: `${c.siteUrl}/sitemap.xml`,
    host: c.siteUrl,
  };
}
