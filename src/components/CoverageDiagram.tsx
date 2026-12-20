"use client";

import { useEffect, useState } from "react";
import { formatMinutes, LK_AHEAD_MINUTES, shiftTimes, ukSeason, type Season, type Zone } from "@/lib/coverage";

type Shift = { label: string; zone: string; start: string; end: string; client?: boolean };
type Model = { title: string; body: string; shifts: readonly Shift[] };

const DAY = 24 * 60;
const HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24];
const pct = (m: number) => `${(Math.max(0, Math.min(DAY, m)) / DAY) * 100}%`;

/**
 * Illustrative coverage models on a 24-hour UK timeline with Sri Lanka local
 * time beneath. Defaults to the UK's current season (GMT or BST) and lets the
 * visitor switch, since Sri Lanka has no daylight saving.
 */
export function CoverageDiagram({ models, note }: { models: readonly Model[]; note: string }) {
  const [season, setSeason] = useState<Season>("gmt");
  useEffect(() => setSeason(ukSeason()), []);
  const ahead = LK_AHEAD_MINUTES[season];

  return (
    <div className="mt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-chalk/70">
          Sri Lanka is <strong className="font-display text-lime">{season === "gmt" ? "5h 30m" : "4h 30m"} ahead</strong> of the UK
          {season === "gmt" ? " in winter (GMT)." : " in summer (BST)."}
        </p>
        <div role="group" aria-label="UK season" className="inline-flex self-start rounded-full border border-chalk/20 p-1 text-sm">
          {(["gmt", "bst"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={season === s}
              onClick={() => setSeason(s)}
              className={`rounded-full px-4 py-1.5 font-display transition ${season === s ? "bg-lime text-black" : "text-chalk/70 hover:text-chalk"}`}
            >
              {s === "gmt" ? "Winter · GMT" : "Summer · BST"}
            </button>
          ))}
        </div>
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
                {/* UK working day guide */}
                <div className="absolute inset-y-0 rounded-md bg-chalk/[0.06]" style={{ left: pct(9 * 60), width: `${(8.5 / 24) * 100}%` }} />
                {m.shifts.map((s) => {
                  const t = shiftTimes({ zone: s.zone as Zone, start: s.start, end: s.end }, season);
                  return (
                    <div key={s.label} className="relative h-9">
                      <div
                        className={`absolute inset-y-0 flex items-center overflow-hidden rounded-lg px-2 text-xs font-medium whitespace-nowrap ${s.client ? "border border-chalk/40 text-chalk" : "bg-lime text-black"}`}
                        style={{ left: pct(t.ukStart), width: `${((Math.min(DAY, t.ukEnd) - Math.max(0, t.ukStart)) / DAY) * 100}%` }}
                      >
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-chalk/40"><span>UK time</span><span>Shaded: UK working day</span></div>
            </div>

            <dl className="mt-6 space-y-2 border-t border-chalk/10 pt-4 text-sm">
              {m.shifts.map((s) => {
                const t = shiftTimes({ zone: s.zone as Zone, start: s.start, end: s.end }, season);
                return (
                  <div key={s.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                    <dt className="text-chalk/70">{s.label}</dt>
                    <dd className="tabular-nums">
                      <span className="text-chalk">UK {formatMinutes(t.ukStart)}–{formatMinutes(t.ukEnd)}</span>
                      <span className="mx-2 text-chalk/30">·</span>
                      <span className="text-lime">Sri Lanka {formatMinutes(t.lkStart)}–{formatMinutes(t.lkEnd)}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-sm text-chalk/60">{note} <span className="sr-only">Sri Lanka is currently {ahead / 60} hours ahead.</span></p>
    </div>
  );
}
