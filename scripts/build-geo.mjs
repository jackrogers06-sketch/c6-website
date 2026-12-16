// Generates the small geo datasets used by the heritage story (map + globe).
// Source: Natural Earth via the world-atlas package (public domain).
// Run: node scripts/build-geo.mjs  — outputs are committed, so this only
// needs re-running if the data or dot spacing changes.
import { readFileSync, writeFileSync } from "node:fs";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";

const load = (f) => JSON.parse(readFileSync(new URL(`../node_modules/world-atlas/${f}`, import.meta.url)));
const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
const roundCoords = (c, d) => (typeof c[0] === "number" ? [round(c[0], d), round(c[1], d)] : c.map((x) => roundCoords(x, d)));

// 1. Sri Lanka outline (10m detail) for the large dot map.
const c10 = load("countries-10m.json");
const lanka = feature(c10, { type: "GeometryCollection", geometries: c10.objects.countries.geometries.filter((g) => g.id === "144") }).features[0];
lanka.geometry.coordinates = roundCoords(lanka.geometry.coordinates, 3);
lanka.properties = { name: "Sri Lanka" };

// Dot grid over Sri Lanka (spacing in degrees).
const step = 0.065;
const lankaDots = [];
for (let lat = 5.85; lat <= 9.9; lat += step)
  for (let lon = 79.5; lon <= 81.95; lon += step)
    if (geoContains(lanka, [lon, lat])) lankaDots.push([round(lon, 3), round(lat, 3)]);

// 2. World land dots for the globe (110m land, 2° grid, staggered rows).
const land = feature(load("land-110m.json"), load("land-110m.json").objects.land);
const worldDots = [];
for (let lat = -58; lat <= 82; lat += 2) {
  const offset = (Math.round(lat / 2) % 2) * 1;
  for (let lon = -180 + offset; lon < 180; lon += 2) if (geoContains(land, [lon, lat])) worldDots.push([lon, lat]);
}

// Simplified Sri Lanka outline for highlighting on the globe (50m).
const c50 = load("countries-50m.json");
const lanka50 = feature(c50, { type: "GeometryCollection", geometries: c50.objects.countries.geometries.filter((g) => g.id === "144") }).features[0];
lanka50.geometry.coordinates = roundCoords(lanka50.geometry.coordinates, 2);

writeFileSync(new URL("../src/content/geo/sri-lanka.json", import.meta.url), JSON.stringify({ outline: lanka, dots: lankaDots }));
writeFileSync(new URL("../src/content/geo/globe.json", import.meta.url), JSON.stringify({ dots: worldDots, lanka: lanka50.geometry }));
console.log(`Sri Lanka dots: ${lankaDots.length}, world dots: ${worldDots.length}`);
