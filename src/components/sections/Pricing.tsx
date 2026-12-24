import { hero, pricing } from "@/content/copy";
import { PromisePoints } from "./Hero";
import { RegionPrice, RegionSwitcher } from "../RegionSwitcher";
import { TrackedLink } from "../TrackedLink";
import { OfferCard } from "../OfferCard";

export function Pricing({ home }: { home: string }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="glow absolute left-1/2 top-10 h-[640px] w-[640px] -translate-x-1/2" />
      <div className="container-c6 relative py-24 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-lime">{pricing.eyebrow}</p>
          <h2 id="pricing-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{pricing.headline}</h2>
          <p className="mt-6 text-lg leading-relaxed text-chalk/75">{pricing.intro}</p>
          <div className="mt-8 flex justify-center"><RegionSwitcher label="Show prices for" /></div>
        </div>

        <div className="card-premium mx-auto mt-14 grid max-w-5xl gap-10 rounded-[2rem] p-8 shadow-[0_40px_120px_-40px_rgb(143_249_3/0.35)] sm:p-12 lg:grid-cols-2">
          <div>
            <p className="text-sm text-chalk/60">From</p>
            <p className="mt-1 font-display text-[clamp(4rem,10vw,7rem)] font-semibold leading-none tracking-[-0.045em] text-lime" aria-live="polite"><RegionPrice /></p>
            <p className="mt-3 font-display text-lg">{pricing.unit}</p>
            <p className="mt-4 text-sm text-chalk/60">{pricing.fromNote}</p>
            <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="pricing" className="btn-lime mt-8">
              {pricing.cta} <span aria-hidden>→</span>
            </TrackedLink>
          </div>
          <ul className="space-y-4">
            {pricing.includes.map((i) => (
              <li key={i} className="flex gap-3 text-chalk/85"><span aria-hidden className="text-lime">✓</span>{i}</li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-6 max-w-5xl"><OfferCard home={home} location="pricing_offer" /></div>

        <div className="mx-auto mt-6 grid max-w-5xl gap-6 rounded-[2rem] border border-teal/30 bg-teal/[0.04] p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
          <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{hero.promise}</p>
          <PromisePoints />
        </div>

        <ul className="mx-auto mt-6 grid max-w-5xl gap-4 sm:grid-cols-3">
          {pricing.terms.map((t) => (
            <li key={t.title} className="rounded-3xl border border-chalk/12 bg-chalk/[0.03] p-7">
              <h3 className="font-display text-2xl font-semibold">{t.title}</h3>
              <p className="mt-2 text-chalk/70">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
