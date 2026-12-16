import { hero } from "@/content/copy";
import { TrackedLink } from "../TrackedLink";
import { MultiplyGrid } from "../MultiplyGrid";

export function Hero({ home }: { home: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div aria-hidden className="glow absolute -right-32 -top-40 h-[760px] w-[760px] motion-safe:animate-float" />
      <div className="container-c6 relative grid gap-14 pb-20 pt-16 sm:pt-28 lg:grid-cols-12 lg:pb-36 lg:pt-40">
        <div className="lg:col-span-8 motion-safe:animate-rise">
          <p className="eyebrow text-lime">{hero.eyebrow}</p>
          <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
            Intelligence <span className="text-lime">Multiplied.</span>
          </h1>
          <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-chalk sm:text-3xl">{hero.subhead}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">{hero.body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="hero" className="btn-lime text-base">
              {hero.primaryCta} <span aria-hidden>→</span>
            </TrackedLink>
            <a href="#approach" className="btn-ghost-dark text-base">{hero.secondaryCta}</a>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-chalk/75">
            {hero.supporting.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 bg-lime" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-chalk/60">{hero.credibility}</p>
        </div>
        <div className="hidden items-center lg:col-span-4 lg:flex">
          <MultiplyGrid />
        </div>
      </div>
      <div aria-hidden className="hairline" />
    </section>
  );
}
