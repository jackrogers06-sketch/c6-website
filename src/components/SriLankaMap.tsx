import { geoMercator, geoPath } from "d3-geo";
import type { Feature } from "geojson";
import lanka from "@/content/geo/sri-lanka.json";
import { PLACES } from "@/lib/globe";

const W = 640, H = 820, PAD = 40;
const outline = lanka.outline as unknown as Feature;
const projection = geoMercator().fitExtent([[230, PAD], [W - PAD, H - PAD - 20]], outline);
const path = geoPath(projection);
const p = (c: [number, number]) => projection(c)!;
const DOTS = (lanka.dots as [number, number][])
  .map((d) => {
    const [x, y] = p(d);
    return `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
  })
  .join("");

/**
 * Original dot-matrix map of Sri Lanka (Natural Earth data), rendered on the
 * server as static SVG. Graticule ticks give it a cartographic finish; Colombo
 * is marked, where the founder lived in the 1990s and where C6 begins.
 */
export function SriLankaMap() {
  const colombo = p(PLACES.colombo.coord);
  const lats = [6, 7, 8, 9];
  const lons = [80, 81];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of Sri Lanka with Colombo marked" className="h-auto w-full">
      <defs>
        <radialGradient id="lk-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#8FF903" stopOpacity="0.16" />
          <stop offset="1" stopColor="#8FF903" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#lk-glow)" />

      {/* Graticule ticks */}
      <g className="font-display" fontSize="12" fill="rgb(245 245 240 / 0.45)">
        {lats.map((lat) => {
          const y = p([79.5, lat])[1];
          return (
            <g key={lat}>
              <line x1={PAD} x2={W - PAD} y1={y} y2={y} stroke="rgb(245 245 240 / 0.08)" strokeDasharray="2 6" />
              {lat !== 7 && <text x={PAD - 4} y={y - 6}>{lat}°N</text>}
            </g>
          );
        })}
        {lons.map((lon) => {
          const x = p([lon, 7])[0];
          return (
            <g key={lon}>
              <line x1={x} x2={x} y1={PAD - 10} y2={H - PAD} stroke="rgb(245 245 240 / 0.08)" strokeDasharray="2 6" />
              <text x={x + 6} y={H - PAD + 14}>{lon}°E</text>
            </g>
          );
        })}
      </g>

      {/* Coast outline and dots */}
      <path d={path(outline) ?? ""} fill="rgb(143 249 3 / 0.04)" stroke="rgb(143 249 3 / 0.55)" strokeWidth="1" />
      {/* All dots as one path: zero-length round-capped segments (one DOM node, not ~1,300). */}
      <path d={DOTS} stroke="#f5f5f0" strokeOpacity="0.8" strokeWidth="5.2" strokeLinecap="round" fill="none" />

      {/* Colombo */}
      <g transform={`translate(${colombo[0].toFixed(1)} ${colombo[1].toFixed(1)})`}>
        <circle r="22" fill="none" stroke="#8FF903" strokeOpacity="0.6" className="motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]" />
        <circle r="9" fill="#8FF903" />
        <line x1="-14" x2="-120" y1="0" y2="0" stroke="#8FF903" strokeWidth="1" />
        <text x="-128" y="-8" textAnchor="end" className="font-display" fontSize="22" fontWeight="600" fill="#f5f5f0">Colombo</text>
        <text x="-128" y="16" textAnchor="end" className="font-display" fontSize="13" fill="rgb(245 245 240 / 0.6)">6.93°N 79.86°E</text>
      </g>
    </svg>
  );
}
