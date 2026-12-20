import { hero } from "@/content/copy";
import { NetworkGlobe } from "../Globe";
import { RegionText } from "../RegionSwitcher";
import { TrackedLink } from "../TrackedLink";

export function PromisePoints({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <ul className="space-y-3">
      {hero.promisePoints.map((p) => (
        <li key={p} className={`flex gap-3 text-lg leading-snug ${tone === "dark" ? "text-chalk/85" : "text-ink/85"}`}>
          <span aria-hidden className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-[11px] font-bold text-black">✓</span>
          <span><RegionText text={p} /></span>
        </li>
      ))}
    </ul>
  );
}

export function Hero({ home }: { home: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div aria-hidden className="glow absolute -right-32 -top-40 h-[760px] w-[760px] motion-safe:animate-float" />
      <div className="container-c6 relative grid items-center gap-14 pb-20 pt-14 sm:pt-24 lg:grid-cols-12 lg:pb-28 lg:pt-28">
        <div className="lg:col-span-7 motion-safe:animate-rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-chalk/15 bg-chalk/[0.04] px-3 py-1.5 text-xs text-chalk/80">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />Founding team backed by Virgin StartUp
          </p>
          <p className="eyebrow text-lime">{hero.eyebrow}</p>
          <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,9vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
            Intelligence <span className="text-lime">Multiplied.</span>
          </h1>
          <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-teal sm:text-3xl">{hero.promise}</p>
          <div className="mt-8 max-w-2xl"><PromisePoints /></div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="hero" className="btn-lime text-base">
              {hero.primaryCta} <span aria-hidden>→</span>
            </TrackedLink>
            <a href={`${home}#approach`} className="btn-ghost-dark text-base">{hero.secondaryCta}</a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
          <div aria-hidden className="glow absolute inset-0 scale-110" />
          <NetworkGlobe label="Spinning globe showing routes from Colombo, Sri Lanka, to London, New York, Dubai, Singapore and Sydney" />
          <figcaption className="mt-1 text-center font-display text-[11px] uppercase tracking-[0.18em] text-chalk/50">
            Colombo to London, New York, Dubai, Singapore and Sydney
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
