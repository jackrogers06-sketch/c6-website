import { describe, expect, it } from "vitest";
import { formatMinutes, shiftTimes, ukSeason } from "@/lib/coverage";
import { getConfig, resolveSiteMode } from "@/lib/config";

describe("coverage times", () => {
  it("converts a UK shift to Sri Lanka time in winter and summer", () => {
    const winter = shiftTimes({ zone: "uk", start: "09:00", end: "17:30" }, "gmt");
    expect(formatMinutes(winter.lkStart)).toBe("14:30");
    expect(formatMinutes(winter.lkEnd)).toBe("23:00");
    const summer = shiftTimes({ zone: "uk", start: "09:00", end: "17:30" }, "bst");
    expect(formatMinutes(summer.lkStart)).toBe("13:30");
  });

  it("keeps a Sri Lanka shift fixed in local time and moves its UK time", () => {
    const winter = shiftTimes({ zone: "lk", start: "09:00", end: "17:30" }, "gmt");
    expect(formatMinutes(winter.ukStart)).toBe("03:30");
    const summer = shiftTimes({ zone: "lk", start: "09:00", end: "17:30" }, "bst");
    expect(formatMinutes(summer.ukStart)).toBe("04:30");
  });

  it("detects the UK season", () => {
    expect(ukSeason(new Date("2026-01-15T12:00:00Z"))).toBe("gmt");
    expect(ukSeason(new Date("2026-07-15T12:00:00Z"))).toBe("bst");
  });
});

describe("site mode on preview deployments", () => {
  it("shows the commercial site on a Vercel preview with no SITE_MODE", () => {
    expect(resolveSiteMode({ VERCEL_ENV: "preview" })).toBe("commercial");
    expect(resolveSiteMode({ VERCEL_ENV: "production" })).toBe("stealth");
    expect(resolveSiteMode({ VERCEL_ENV: "preview", SITE_MODE: "stealth" })).toBe("stealth");
  });

  it("never indexes a preview deployment", () => {
    const c = getConfig({ VERCEL_ENV: "preview", SITE_MODE: "commercial", SITE_URL: "https://withc6.com" });
    expect(c.previewDeployment).toBe(true);
    expect(c.indexable).toBe(false);
    expect(getConfig({ SITE_MODE: "commercial", SITE_URL: "https://withc6.com" }).indexable).toBe(true);
  });
});
