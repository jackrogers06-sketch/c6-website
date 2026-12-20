import { describe, expect, it } from "vitest";
import { describeGap, lkAheadOf, regionFromTimeZone } from "@/lib/regions";
import { getConfig, resolveSiteMode } from "@/lib/config";

describe("regions", () => {
  it("knows how far Sri Lanka is ahead of each region, with daylight saving", () => {
    const winter = new Date("2026-01-15T12:00:00Z"), summer = new Date("2026-07-15T12:00:00Z");
    expect(lkAheadOf("uk", winter)).toBe(330);
    expect(lkAheadOf("uk", summer)).toBe(270);
    expect(lkAheadOf("ae", winter)).toBe(90);
    expect(lkAheadOf("us", winter)).toBe(630);
    expect(lkAheadOf("au", winter)).toBe(-330); // Sydney summer time (AEDT)
    expect(describeGap(-330)).toBe("5h 30m behind");
  });

  it("guesses the region from the browser time zone", () => {
    expect(regionFromTimeZone("America/Chicago")).toBe("us");
    expect(regionFromTimeZone("Asia/Dubai")).toBe("ae");
    expect(regionFromTimeZone("Australia/Perth")).toBe("au");
    expect(regionFromTimeZone("Europe/Paris")).toBe("uk");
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
