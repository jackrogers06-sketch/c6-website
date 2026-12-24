/**
 * Visitor regions for the hours and pricing switchers. UK is the default and
 * main market. Prices are marketing-rounded from the UK price (Dec 2026) and
 * set by Jack; they are not live exchange rates.
 */
export type RegionKey = "uk" | "us" | "ae" | "au";

export const REGIONS: Record<RegionKey, { label: string; short: string; timeZone: string; city: string; price: string; currency: string; amount: number }> = {
  uk: { label: "United Kingdom", short: "UK", timeZone: "Europe/London", city: "London", price: "£2,400", currency: "GBP", amount: 2400 },
  us: { label: "United States", short: "US", timeZone: "America/New_York", city: "New York", price: "$3,000", currency: "USD", amount: 3000 },
  ae: { label: "Dubai", short: "Dubai", timeZone: "Asia/Dubai", city: "Dubai", price: "AED 11,000", currency: "AED", amount: 11000 },
  au: { label: "Australia", short: "Australia", timeZone: "Australia/Sydney", city: "Sydney", price: "A$4,600", currency: "AUD", amount: 4600 },
};

export const REGION_KEYS = Object.keys(REGIONS) as RegionKey[];

/** Best guess from the browser's time zone; anything else stays UK. */
// US time zones only, so visitors elsewhere in the Americas get the default UK price.
const US_ZONES = /^(America\/(New_York|Detroit|Chicago|Denver|Phoenix|Boise|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Nome|Yakutat|Adak|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu|US\/.+)$/;

/** Region from the browser's time zone. Only places we price for get their own currency; everyone else gets the UK default. */
export function regionFromTimeZone(tz: string | undefined): RegionKey {
  if (!tz) return "uk";
  if (US_ZONES.test(tz)) return "us";
  if (tz === "Asia/Dubai") return "ae";
  if (tz.startsWith("Australia/")) return "au";
  return "uk";
}

/** Offset of a time zone from UTC in minutes at a moment (DST-aware). */
export function offsetMinutes(timeZone: string, at = new Date()): number {
  const name = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "shortOffset" })
    .formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

/** Minutes Sri Lanka is ahead of the region (negative = behind). */
export function lkAheadOf(region: RegionKey, at = new Date()): number {
  return offsetMinutes("Asia/Colombo", at) - offsetMinutes(REGIONS[region].timeZone, at);
}

export function describeGap(mins: number): string {
  const a = Math.abs(mins), h = Math.floor(a / 60), m = a % 60;
  const t = `${h}h${m ? ` ${m}m` : ""}`;
  return mins === 0 ? "on the same time" : mins > 0 ? `${t} ahead` : `${t} behind`;
}

/**
 * Starting values for the ROI calculator in each region. These are only
 * editable defaults for the visitor's own figures, not market claims.
 */
export const CALC_DEFAULTS: Record<RegionKey, { cost: number; costMax: number; revenue: number; revenueMax: number; step: number }> = {
  uk: { cost: 45000, costMax: 150000, revenue: 120000, revenueMax: 500000, step: 1000 },
  us: { cost: 85000, costMax: 250000, revenue: 180000, revenueMax: 750000, step: 1000 },
  ae: { cost: 240000, costMax: 700000, revenue: 550000, revenueMax: 2500000, step: 5000 },
  au: { cost: 95000, costMax: 300000, revenue: 220000, revenueMax: 900000, step: 1000 },
};

/** Pure ROI maths, shared by the calculator and its tests. `uplift` is a percentage (0 = no change). */
export function roi(i: { cost: number; revenue: number; hires: number; uplift: number; c6Monthly: number }) {
  const c6Annual = i.c6Monthly * 12;
  return {
    c6Annual,
    savingPerHire: i.cost - c6Annual,
    savingTotal: (i.cost - c6Annual) * i.hires,
    projectedRevenuePerHead: i.revenue * (1 + i.uplift / 100),
    extraRevenueTotal: i.revenue * (i.uplift / 100) * i.hires,
    hiresForOne: c6Annual > 0 ? Math.floor(i.cost / c6Annual) : 0,
  };
}
