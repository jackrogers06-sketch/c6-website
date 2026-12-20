"use client";

import { useEffect, useState } from "react";
import { describeGap, lkAheadOf, REGIONS } from "@/lib/regions";
import { RegionSwitcher, useRegion } from "./RegionSwitcher";

type Shift = { label: string; zone: string; start: string; end: string; client?: boolean };
type Model = { title: string; body: string; shifts: readonly Shift[] };

const DAY = 24 * 60;
const HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24];
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const norm = (m: number) => ((m % DAY) + DAY) % DAY;
const fmt = (m: number) => { const n = norm(m); return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`; };
const pct = (m: number) => `${(m / DAY) * 100}%`;

/** Local start/end for the visitor's region and for Sri Lanka. */
function times(s: Shift, ahead: number) {
  const a = toMin(s.start), b = toMin(s.end);
  return s.zone === "lk" ? { local: [a - ahead, b - ahead], lk: [a, b] } : { local: [a, b], lk: [a + ahead, b + ahead] };
}

/** A shift as one or two bars on a 0–24h axis (split when it crosses midnight). */
function segments([start, end]: number[]) {
  const s = norm(start), len = end - start;
  return s + len <= DAY ? [[s, s + len]] : [[s, DAY], [0, s + len - DAY]];
}

/**
 * Illustrative coverage models on a 24-hour timeline in the visitor's local
 * time (UK, US Eastern, Dubai or Sydney), with Sri Lanka time beneath. Uses
 * today's offsets, so daylight saving is handled automatically.
 */
export function CoverageDiagram({ models, note }: { models: readonly Model[]; note: string }) {
  const region = useRegion();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const ahead = lkAheadOf(region, now ?? new Date("2026-01-15T12:00:00Z"));
  const r = REGIONS[region];

  return (
    <div className="mt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-chalk/70" aria-live="polite">
          Sri Lanka is <strong className="font-display text-lime">{describeGap(ahead)}</strong> of {r.city} today.
        </p>
        <RegionSwitcher label="Show hours for" />
      </div>

      <ul className="mt-8 grid gap-4 lg:grid-cols-2">
        {models.map((m) => (
          <li key={m.title} className="card-premium rounded-3xl p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{m.title}</h3>
            <p className="mt-2 text-chalk/70">{m.body}</p>

            <div className="mt-8" aria-hidden>
              <div className="relative h-5 text-[10px] text-chalk/50">
                {HOURS.map((h) => (
                  <span key={h} className="absolute -translate-x-1/2 tabular-nums first:translate-x-0 last:-translate-x-full" style={{ left: pct(h * 60) }}>
                    {String(h % 24).padStart(2, "0")}
                  </span>
                ))}
              </div>
              <div className="relative space-y-2">
                <div className="absolute inset-y-0 rounded-md bg-chalk/[0.06]" style={{ left: pct(9 * 60), width: pct(8.5 * 60) }} />
                {m.shifts.map((s) => (
                  <div key={s.label} className="relative h-9">
                    {segments(times(s, ahead).local).map(([a, b], i) => (
                      <div
                        key={i}
                        className={`absolute inset-y-0 flex items-center overflow-hidden rounded-lg px-2 text-xs font-medium whitespace-nowrap ${s.client ? "border border-chalk/40 text-chalk" : "bg-lime text-black"}`}
                        style={{ left: pct(a), width: pct(b - a) }}
                      >
                        {i === 0 && b - a > 120 ? s.label : ""}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-chalk/40"><span>{r.short} local time</span><span>Shaded: your working day</span></div>
            </div>

            <dl className="mt-6 space-y-2 border-t border-chalk/10 pt-4 text-sm">
              {m.shifts.map((s) => {
                const t = times(s, ahead);
                return (
                  <div key={s.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                    <dt className="text-chalk/70">{s.label}</dt>
                    <dd className="tabular-nums">
                      <span className="text-chalk">{r.short} {fmt(t.local[0])}–{fmt(t.local[1])}</span>
                      <span className="mx-2 text-chalk/30">·</span>
                      <span className="text-lime">Sri Lanka {fmt(t.lk[0])}–{fmt(t.lk[1])}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-sm text-chalk/60">{note} Times use today’s clocks and move by an hour when daylight saving changes.</p>
    </div>
  );
}
