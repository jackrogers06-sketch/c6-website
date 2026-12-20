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
export function regionFromTimeZone(tz: string | undefined): RegionKey {
  if (!tz) return "uk";
  if (tz.startsWith("America/")) return "us";
  if (tz === "Asia/Dubai" || tz === "Asia/Muscat") return "ae";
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
