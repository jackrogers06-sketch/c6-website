"use client";

import { useEffect, useRef } from "react";
import globe from "@/content/geo/globe.json";
import { mountClocks, mountGlobe, mountNetworkGlobe, type GlobeData } from "@/lib/globe";
import { REGIONS } from "@/lib/regions";
import { useRegion } from "./RegionSwitcher";

/** Interactive dot-matrix globe: Sri Lanka in lime, linked to London by a live arc. Drag to turn. */
export function Globe({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? mountGlobe(canvas.current, globe as unknown as GlobeData) : undefined), []);
  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      data-globe
      className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}

/** Spinning flight-map globe: Colombo linked to London, New York, Dubai and Sydney. Drag to turn. */
export function NetworkGlobe({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const region = useRegion();
  const focus = useRef<string | null>(null);
  focus.current = REGIONS[region].city;
  useEffect(() => (canvas.current ? mountNetworkGlobe(canvas.current, globe as unknown as GlobeData, () => focus.current) : undefined), []);
  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}

/** Live London and Colombo clocks. Server-renders placeholders, fills in on the client. */
export function Clocks({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? mountClocks(root.current) : undefined), []);
  return (
    <div ref={root} className={className} data-clocks>
      {[
        { city: "London", tz: "Europe/London" },
        { city: "Colombo", tz: "Asia/Colombo" },
      ].map((c) => (
        <div key={c.city}>
          <p className="text-sm text-chalk/60">{c.city}</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
            <span data-tz={c.tz} suppressHydrationWarning>--:--</span>
          </p>
        </div>
      ))}
      <div>
        <p className="text-sm text-chalk/60">Time difference</p>
        <p className="mt-1 whitespace-nowrap font-display text-3xl font-semibold tracking-tight text-lime sm:text-4xl">
          +<span data-tz-diff suppressHydrationWarning>—</span>
        </p>
      </div>
    </div>
  );
}
