"use client";

import { useEffect, useState } from "react";
import { CALC_DEFAULTS, REGIONS, roi } from "@/lib/regions";
import { track } from "@/lib/analytics";
import { RegionSwitcher, usePriceRegion } from "./RegionSwitcher";

function Slider({ id, label, hint, value, min, max, step, onChange, format }: {
  id: string; label: string; hint?: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; format: (v: number) => string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-display text-base font-medium">{label}</label>
        <output htmlFor={id} className="font-display text-xl font-semibold tabular-nums text-lime">{format(value)}</output>
      </div>
      {hint && <p className="mt-1 text-sm text-chalk/55">{hint}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full cursor-pointer accent-lime"
      />
    </div>
  );
}

/**
 * ROI calculator. Visitors enter their own cost per hire and revenue per head;
 * the cost saving leads. The AI uplift is their own estimate (starts at 0%), shown as a projection only.
 */
export function RoiCalculator({ home, researchHref }: { home: string; researchHref: string }) {
  const region = usePriceRegion();
  const r = REGIONS[region];
  const d = CALC_DEFAULTS[region];
  const [cost, setCost] = useState(d.cost);
  const [revenue, setRevenue] = useState(d.revenue);
  const [hires, setHires] = useState(3);
  const [uplift, setUplift] = useState(0);
  useEffect(() => { setCost(d.cost); setRevenue(d.revenue); }, [d.cost, d.revenue]);

  const money = (v: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: r.currency, maximumFractionDigits: 0 }).format(v);
  const res = roi({ cost, revenue, hires, uplift, c6Monthly: r.amount });

  return (
    <div className="card-premium grid gap-10 rounded-[2rem] p-6 shadow-[0_40px_120px_-40px_rgb(143_249_3/0.3)] sm:p-10 lg:grid-cols-2">
      <div className="space-y-8">
        <RegionSwitcher label="Calculate for" />
        <Slider id="roi-cost" label="Your cost per hire today" hint="Annual salary plus taxes, benefits, recruitment and equipment." value={cost} min={d.step * 10} max={d.costMax} step={d.step} onChange={setCost} format={money} />
        <Slider id="roi-revenue" label="Revenue each person generates today" hint="Annual revenue per head, or the value of the work." value={revenue} min={0} max={d.revenueMax} step={d.step * 5} onChange={setRevenue} format={money} />
        <Slider id="roi-hires" label="Number of hires" value={hires} min={1} max={20} step={1} onChange={setHires} format={(v) => String(v)} />
        <Slider id="roi-uplift" label="Optional: AI revenue uplift" hint="Your own estimate. Starts at 0%." value={uplift} min={0} max={50} step={5} onChange={setUplift} format={(v) => `${v}%`} />
      </div>

      <div className="flex flex-col" aria-live="polite">
        <dl className="grid flex-1 gap-px overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/10 sm:grid-cols-2">
          <div className="bg-ink p-6 sm:col-span-2">
            <dt className="text-sm text-chalk/60">Annual cost saving{hires > 1 ? ` across ${hires} hires` : ""}</dt>
            <dd className={`mt-1 font-display text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] ${res.savingTotal >= 0 ? "text-lime" : "text-chalk"}`}>
              {money(res.savingTotal)}
            </dd>
            <dd className="mt-2 text-sm text-chalk/60">{money(cost)} today minus C6 at {money(res.c6Annual)} a year ({r.price} a month) per hire.</dd>
          </div>
          <div className="bg-ink p-6">
            <dt className="text-sm text-chalk/60">Projected revenue per head</dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-teal">{money(res.projectedRevenuePerHead)}</dd>
            <dd className="mt-1 text-xs text-chalk/60">{money(revenue)} + {uplift}%</dd>
          </div>
          <div className="bg-ink p-6">
            <dt className="text-sm text-chalk/60">Projected extra revenue a year</dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-teal">{money(res.extraRevenueTotal)}</dd>
          </div>
          <div className="bg-ink p-6 sm:col-span-2">
            <dt className="text-sm text-chalk/60">C6 professionals for the cost of one hire today</dt>
            <dd className="mt-1 font-display text-3xl font-semibold">{res.hiresForOne}</dd>
          </div>
        </dl>
        <a
          href={`${home}#contact`}
          onClick={() => track("employer_cta_click", { cta_location: "roi_calculator" })}
          className="btn-lime mt-6 self-start"
        >
          Book free assessment <span aria-hidden>→</span>
        </a>
        <p className="mt-4 text-xs leading-relaxed text-chalk/55">
          Projections only, not a guarantee. The AI uplift is your own estimate. For context, PwC found revenue per employee grew 27% in the industries most exposed to AI, against 9% in the least exposed (
          <a href={researchHref} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-lime">PwC Global AI Jobs Barometer, 2025</a>
          ). C6 prices are from-prices; your final price depends on role and seniority.
        </p>
      </div>
    </div>
  );
}
