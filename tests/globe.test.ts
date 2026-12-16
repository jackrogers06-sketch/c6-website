import { describe, expect, it } from "vitest";
import { colomboAheadOfLondon, LONDON_COLOMBO_KM, tzOffsetMinutes } from "@/lib/globe";

describe("heritage globe helpers", () => {
  it("computes London–Colombo distance (about 8,700 km)", () => {
    expect(LONDON_COLOMBO_KM).toBeGreaterThan(8500);
    expect(LONDON_COLOMBO_KM).toBeLessThan(8900);
  });

  it("knows Colombo is UTC+5:30 and handles UK summer time", () => {
    expect(tzOffsetMinutes("Asia/Colombo", new Date("2026-01-15T12:00:00Z"))).toBe(330);
    expect(colomboAheadOfLondon(new Date("2026-01-15T12:00:00Z"))).toBe("5h 30m");
    expect(colomboAheadOfLondon(new Date("2026-07-15T12:00:00Z"))).toBe("4h 30m");
  });
});
