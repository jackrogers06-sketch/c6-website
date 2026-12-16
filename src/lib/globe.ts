/**
 * Framework-free renderer for the heritage globe (canvas) and live clocks.
 * Used by the React components and by the static preview, so both behave the same.
 */
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import type { Geometry } from "geojson";

export type LonLat = [number, number];
export type GlobeData = { dots: LonLat[]; lanka: Geometry };

export const PLACES = {
  colombo: { name: "Colombo", coord: [79.861, 6.927] as LonLat },
  london: { name: "London", coord: [-0.128, 51.507] as LonLat },
};

/** Great-circle distance London–Colombo in km, rounded to the nearest 100. */
export const LONDON_COLOMBO_KM = Math.round((geoDistance(PLACES.london.coord, PLACES.colombo.coord) * 6371) / 100) * 100;

const LIME = "198,246,91";
const CHALK = "245,245,240";

export function mountGlobe(canvas: HTMLCanvasElement, data: GlobeData): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mid = geoInterpolate(PLACES.london.coord, PLACES.colombo.coord)(0.5);
  const arc = geoInterpolate(PLACES.london.coord, PLACES.colombo.coord);
  const graticule = geoGraticule10();
  const projection = geoOrthographic().clipAngle(90).precision(0.5);
  const path = geoPath(projection, ctx);
  const lanka = { type: "Feature", geometry: data.lanka, properties: {} } as const;

  let size = 0, dpr = 1, raf = 0, visible = true;
  let drag: { x: number; y: number; lon: number; lat: number } | null = null;
  const user = { lon: 0, lat: 0 };
  const start = performance.now();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(size * dpr);
  }

  function frame(now: number) {
    const t = now - start;
    const sway = reduce ? 0 : Math.sin(t / 7000) * 16;
    const lon = mid[0] + sway + user.lon;
    const lat = Math.max(-60, Math.min(60, mid[1] - 6 + user.lat));
    const S = size * dpr, r = S * 0.4, c = S / 2;
    projection.scale(r).translate([c, c]).rotate([-lon, -lat]);
    const center: LonLat = [lon, lat];

    ctx!.clearRect(0, 0, S, S);

    // Atmosphere glow
    const halo = ctx!.createRadialGradient(c, c, r * 0.9, c, c, r * 1.35);
    halo.addColorStop(0, `rgba(${LIME},0.18)`);
    halo.addColorStop(1, `rgba(${LIME},0)`);
    ctx!.fillStyle = halo;
    ctx!.fillRect(0, 0, S, S);

    // Sphere
    const sphere = ctx!.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.1, c, c, r);
    sphere.addColorStop(0, "#1c2a35");
    sphere.addColorStop(1, "#0a1016");
    ctx!.beginPath(); path({ type: "Sphere" }); ctx!.fillStyle = sphere; ctx!.fill();
    ctx!.lineWidth = 1 * dpr; ctx!.strokeStyle = `rgba(${LIME},0.35)`; ctx!.stroke();

    // Graticule
    ctx!.beginPath(); path(graticule); ctx!.lineWidth = 0.6 * dpr; ctx!.strokeStyle = `rgba(${CHALK},0.06)`; ctx!.stroke();

    // Land dots, brighter towards the centre of the visible face
    const dot = Math.max(1, r / 210);
    for (const p of data.dots) {
      const d = geoDistance(p, center);
      if (d > 1.52) continue;
      const xy = projection(p);
      if (!xy) continue;
      const a = 0.15 + 0.55 * Math.cos(d);
      ctx!.fillStyle = `rgba(${CHALK},${a.toFixed(3)})`;
      ctx!.fillRect(xy[0] - dot, xy[1] - dot, dot * 2, dot * 2);
    }

    // Sri Lanka, filled lime
    ctx!.beginPath(); path(lanka); ctx!.fillStyle = `rgb(${LIME})`; ctx!.fill();

    // Raised great-circle arc London → Colombo, with a travelling light
    const A = projection(PLACES.london.coord), B = projection(PLACES.colombo.coord);
    let nx = 0, ny = -1, len = 0;
    if (A && B) {
      const dx = B[0] - A[0], dy = B[1] - A[1];
      len = Math.hypot(dx, dy) || 1;
      nx = dy / len; ny = -dx / len;
      if (ny > 0) { nx = -nx; ny = -ny; } // bow upwards
    }
    const lift = (k: number): [number, number] | null => {
      const xy = projection(arc(k));
      if (!xy) return null;
      const h = 0.2 * len * Math.sin(Math.PI * k);
      return [xy[0] + nx * h, xy[1] + ny * h];
    };
    ctx!.beginPath();
    for (let i = 0; i <= 64; i++) {
      const q = lift(i / 64);
      if (q) i ? ctx!.lineTo(q[0], q[1]) : ctx!.moveTo(q[0], q[1]);
    }
    ctx!.lineWidth = 1.6 * dpr; ctx!.strokeStyle = `rgba(${LIME},0.9)`;
    ctx!.setLineDash([5 * dpr, 6 * dpr]); ctx!.lineDashOffset = reduce ? 0 : -t / 60; ctx!.stroke(); ctx!.setLineDash([]);
    if (!reduce) {
      const k = (t / 3800) % 1, q = lift(k);
      if (q) {
        ctx!.beginPath(); ctx!.arc(q[0], q[1], 3.2 * dpr, 0, Math.PI * 2);
        ctx!.shadowColor = `rgb(${LIME})`; ctx!.shadowBlur = 14 * dpr; ctx!.fillStyle = `rgb(${LIME})`; ctx!.fill(); ctx!.shadowBlur = 0;
      }
    }

    // Places
    for (const [key, place] of Object.entries(PLACES)) {
      if (geoDistance(place.coord, center) > 1.5) continue;
      const xy = projection(place.coord)!;
      const isHome = key === "colombo";
      if (isHome && !reduce) {
        const k = (t % 2400) / 2400;
        ctx!.beginPath(); ctx!.arc(xy[0], xy[1], (4 + 18 * k) * dpr, 0, Math.PI * 2);
        ctx!.strokeStyle = `rgba(${LIME},${(1 - k).toFixed(3)})`; ctx!.lineWidth = 1.5 * dpr; ctx!.stroke();
      }
      ctx!.beginPath(); ctx!.arc(xy[0], xy[1], 3.5 * dpr, 0, Math.PI * 2);
      ctx!.fillStyle = isHome ? `rgb(${LIME})` : `rgb(${CHALK})`; ctx!.fill();
      ctx!.font = `600 ${Math.round(Math.max(12, r / 22)) * dpr}px "Space Grotesk", system-ui, sans-serif`;
      ctx!.fillStyle = `rgb(${CHALK})`;
      ctx!.textAlign = isHome ? "left" : "right";
      ctx!.fillText(place.name, xy[0] + (isHome ? 12 : -12) * dpr, xy[1] + (isHome ? 18 : -10) * dpr);
    }

    if (!reduce || drag) raf = requestAnimationFrame(frame);
  }

  function play() {
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(frame);
  }

  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, lon: user.lon, lat: user.lat };
    canvas.setPointerCapture(e.pointerId);
    play();
  };
  const onMove = (e: PointerEvent) => {
    if (!drag) return;
    const k = 180 / Math.max(size, 1);
    user.lon = drag.lon - (e.clientX - drag.x) * k;
    user.lat = drag.lat + (e.clientY - drag.y) * k;
  };
  const onUp = () => { drag = null; play(); };

  const ro = new ResizeObserver(() => { resize(); play(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) play(); else cancelAnimationFrame(raf); });
  io.observe(canvas);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  resize();
  play();

  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
  };
}

/** Offset of a time zone from UTC in minutes, at the given moment (DST-aware). */
export function tzOffsetMinutes(timeZone: string, at = new Date()): number {
  const name = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "shortOffset" })
    .formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

/** How far Colombo is ahead of London right now, e.g. "5h 30m". */
export function colomboAheadOfLondon(at = new Date()): string {
  const diff = tzOffsetMinutes("Asia/Colombo", at) - tzOffsetMinutes("Europe/London", at);
  const h = Math.floor(diff / 60), m = diff % 60;
  return `${h}h${m ? ` ${m}m` : ""}`;
}

/** Keeps every [data-tz] element showing the current local time; [data-tz-diff] shows the gap. */
export function mountClocks(root: ParentNode): () => void {
  const tick = () => {
    const now = new Date();
    root.querySelectorAll<HTMLElement>("[data-tz]").forEach((el) => {
      el.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: el.dataset.tz, hour: "2-digit", minute: "2-digit" }).format(now);
    });
    root.querySelectorAll<HTMLElement>("[data-tz-diff]").forEach((el) => { el.textContent = colomboAheadOfLondon(now); });
  };
  tick();
  const id = window.setInterval(tick, 15_000);
  return () => window.clearInterval(id);
}
