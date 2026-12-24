"use client";

import { useEffect, useSyncExternalStore } from "react";
import { REGION_KEYS, REGIONS, regionFromTimeZone, type RegionKey } from "@/lib/regions";

/* One shared region for every switcher on the page (hours and pricing). */
let current: RegionKey = "uk";
let detected = false;
/** Singapore is priced in US dollars (see FAQ) but keeps UK-default hours and maps, until the visitor picks a region. */
let usdPricing = false;
const USD_PRICED_ZONES = new Set(["Asia/Singapore"]);
const listeners = new Set<() => void>();
const KEY = "c6-region";

function set(r: RegionKey) {
  current = r;
  usdPricing = false;
  try { localStorage.setItem(KEY, r); } catch { /* private mode */ }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useRegion(): RegionKey {
  const region = useSyncExternalStore(subscribe, () => current, () => "uk" as RegionKey);
  useEffect(() => {
    if (detected) return;
    detected = true;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const r = saved && saved in REGIONS ? (saved as RegionKey) : regionFromTimeZone(tz);
    usdPricing = !saved && USD_PRICED_ZONES.has(tz);
    if (r !== current || usdPricing) { current = r; listeners.forEach((l) => l()); }
  }, []);
  return region;
}

/** The region whose prices to show: as useRegion, except Singapore visitors see US dollars. */
export function usePriceRegion(): RegionKey {
  const region = useRegion();
  const usd = useSyncExternalStore(subscribe, () => usdPricing, () => false);
  return usd && region === "uk" ? "us" : region;
}

export function RegionSwitcher({ label = "Your location", tone = "dark" }: { label?: string; tone?: "dark" | "light" }) {
  const region = useRegion();
  return (
    <div role="group" aria-label={label} className={`inline-flex flex-wrap gap-1 rounded-full border p-1 text-sm ${tone === "dark" ? "border-chalk/20" : "border-ink/20"}`}>
      {REGION_KEYS.map((k) => (
        <button
          key={k}
          type="button"
          aria-pressed={region === k}
          onClick={() => set(k)}
          className={`rounded-full px-4 py-1.5 font-display transition ${region === k ? "bg-lime text-black" : tone === "dark" ? "text-chalk/70 hover:text-chalk" : "text-ink/70 hover:text-ink"}`}
        >
          {REGIONS[k].short}
        </button>
      ))}
    </div>
  );
}

/** The current region's price, e.g. "£2,400". Server-renders the UK price. */
export function RegionPrice() {
  const region = usePriceRegion();
  return <>{REGIONS[region].price}</>;
}

/** Fills "{region}" and "{price}" in a sentence with the visitor's region and from-price. */
export function RegionText({ text }: { text: string }) {
  const region = useRegion();
  const priceRegion = usePriceRegion();
  const name = region === "au" ? "Australian" : REGIONS[region].short;
  return <>{text.replace("{region}", name).replace("{price}", REGIONS[priceRegion].price)}</>;
}
