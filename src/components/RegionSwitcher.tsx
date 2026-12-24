"use client";

import { useEffect, useSyncExternalStore } from "react";
import { REGION_KEYS, REGIONS, regionFromTimeZone, type RegionKey } from "@/lib/regions";

/* One shared region for every switcher on the page (hours and pricing). */
let current: RegionKey = "uk";
let detected = false;
const listeners = new Set<() => void>();
const KEY = "c6-region";

function set(r: RegionKey) {
  current = r;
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
    const r = saved && saved in REGIONS ? (saved as RegionKey) : regionFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (r !== current) { current = r; listeners.forEach((l) => l()); }
  }, []);
  return region;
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
  const region = useRegion();
  return <>{REGIONS[region].price}</>;
}

/** Fills "{region}" and "{price}" in a sentence with the visitor's region and from-price. */
export function RegionText({ text }: { text: string }) {
  const region = useRegion();
  const name = region === "au" ? "Australian" : REGIONS[region].short;
  return <>{text.replace("{region}", name).replace("{price}", REGIONS[region].price)}</>;
}
