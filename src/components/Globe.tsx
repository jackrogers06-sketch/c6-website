"use client";

import { useEffect, useRef } from "react";
import type { GlobeData } from "@/lib/globe";

type GlobeLib = typeof import("@/lib/globe");
import { REGIONS } from "@/lib/regions";
import { useRegion } from "./RegionSwitcher";

/**
 * Mounts a canvas globe once the browser is idle and the canvas is near the
 * viewport, loading the map data on demand. Keeps the globes off the critical path.
 */
function useLazyGlobe(canvas: React.RefObject<HTMLCanvasElement | null>, mount: (lib: GlobeLib, el: HTMLCanvasElement, data: GlobeData) => (() => void) | void) {
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cleanup: (() => void) | void;
    let cancelled = false;
    const start = () => {
      Promise.all([import("@/lib/globe"), import("@/content/geo/globe.json")]).then(([lib, m]) => {
        if (!cancelled) cleanup = mount(lib, el, m.default as unknown as GlobeData);
      });
    };
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 });
      else setTimeout(start, 200);
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      if (cleanup) cleanup();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Interactive dot-matrix globe: Sri Lanka in lime, linked to London by a live arc. Drag to turn. */
export function Globe({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLazyGlobe(canvas, (lib, el, data) => lib.mountGlobe(el, data));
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
  useLazyGlobe(canvas, (lib, el, data) => lib.mountNetworkGlobe(el, data, () => focus.current));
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
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/globe").then((lib) => {
      if (!cancelled) stop = lib.mountClocks(el);
    });
    return () => {
      cancelled = true;
      if (stop) stop();
    };
  }, []);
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
          +<span data-tz-diff suppressHydrationWarning>-</span>
        </p>
      </div>
    </div>
  );
}
