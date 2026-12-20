import { hero } from "@/content/copy";
import { NetworkGlobe } from "../Globe";
import { TrackedLink } from "../TrackedLink";

export function Hero({ home }: { home: string }) {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
        <div aria-hidden className="glow absolute -right-32 -top-40 h-[760px] w-[760px] motion-safe:animate-float" />
        <div className="container-c6 relative grid items-center gap-14 pb-20 pt-14 sm:pt-24 lg:grid-cols-12 lg:pb-28 lg:pt-32">
          <div className="lg:col-span-8 motion-safe:animate-rise">
            <p className="eyebrow text-lime">{hero.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
              Intelligence <span className="text-lime">Multiplied.</span>
            </h1>
            <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-teal sm:text-4xl">{hero.subhead}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">{hero.body}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="hero" className="btn-lime text-base">
                {hero.primaryCta} <span aria-hidden>→</span>
              </TrackedLink>
              <a href={`${home}#approach`} className="btn-ghost-dark text-base">{hero.secondaryCta}</a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-4 lg:max-w-none">
            <div aria-hidden className="glow absolute inset-0 scale-110" />
            <NetworkGlobe label="Spinning globe showing routes from Colombo, Sri Lanka, to London, New York, Dubai and Sydney" />
            <figcaption className="mt-1 text-center font-display text-[11px] uppercase tracking-[0.18em] text-chalk/50">
              Colombo to London, New York, Dubai and Sydney
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Why C6" className="on-light bg-chalk text-ink">
        <ul className="container-c6 grid gap-4 py-8 font-display text-lg font-semibold sm:grid-cols-3 sm:gap-8 sm:text-xl lg:py-10">
          {hero.credibility.map((c) => (
            <li key={c} className="flex items-center gap-3">
              <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-ink" />
              {c}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
