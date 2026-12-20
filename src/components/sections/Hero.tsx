import { hero, pillars } from "@/content/copy";
import { Claim, isConfirmed } from "../Claim";
import { ElementTile } from "../ElementTile";
import { TrackedLink } from "../TrackedLink";

export function Hero({ home }: { home: string }) {
  const isPreview = home !== "/";
  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
        <div aria-hidden className="glow absolute -right-32 -top-40 h-[760px] w-[760px] motion-safe:animate-float" />
        <div className="container-c6 relative grid items-center gap-14 pb-24 pt-16 sm:pt-28 lg:grid-cols-12 lg:pb-32 lg:pt-36">
          <div className="lg:col-span-8 motion-safe:animate-rise">
            <p className="eyebrow text-lime">{hero.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
              Intelligence <span className="text-lime">Multiplied.</span>
            </h1>
            <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-chalk sm:text-3xl">{hero.subhead}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">{hero.body}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="hero" className="btn-lime text-base">
                {hero.primaryCta} <span aria-hidden>→</span>
              </TrackedLink>
              <a href="#how" className="btn-ghost-dark text-base">{hero.secondaryCta}</a>
            </div>
          </div>
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[19rem] sm:max-w-sm">
              <ElementTile />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="What you get" className="on-light bg-chalk text-ink">
        <ul className="container-c6 grid gap-10 py-14 sm:grid-cols-3 sm:gap-8 lg:py-20">
          {pillars.map((p) => (
            <li key={p.title}>
              <h2 className="font-display text-xl font-semibold sm:text-2xl">
                {/* On the live site an unconfirmed figure is never shown: the title falls back to a figure-free version. */}
                {isPreview || isConfirmed(p.title) ? <Claim text={p.title} /> : ("liveFallback" in p ? p.liveFallback : p.title)}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/75">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
