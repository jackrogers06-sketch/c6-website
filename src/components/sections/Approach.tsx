import { how, why } from "@/content/copy";
import { TrackedLink } from "../TrackedLink";

/** "Why C6" (lime signature moment) and "How it works", anchored as #approach. */
export function Approach({ home }: { home: string }) {
  return (
    <section id="approach" aria-labelledby="why-title">
      <div className="on-light bg-lime text-black">
        <div className="container-c6 py-20 lg:py-28">
          <p className="eyebrow">{why.eyebrow}</p>
          <h2 id="why-title" className="mt-6 max-w-5xl text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">{why.headline}</h2>
          <ul className="mt-14 grid gap-px overflow-hidden border-y border-black/20 bg-black/20 sm:grid-cols-2 lg:grid-cols-4">
            {why.pillars.map((p) => (
              <li key={p.title} className="bg-lime py-8 sm:px-6 sm:first:pl-0">
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-black/80">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-b border-chalk/10">
        <div className="container-c6 py-20 lg:py-28">
          <h2 className="eyebrow text-lime">{how.eyebrow}</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {how.steps.map((s, i) => (
              <li key={s} className="relative border-t border-chalk/20 pt-6">
                <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-lime" />
                <span className="font-display text-5xl font-semibold text-chalk/25">0{i + 1}</span>
                <p className="mt-4 font-display text-xl leading-snug">{s}</p>
              </li>
            ))}
          </ol>
          <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="how_it_works" className="btn-lime mt-14">
            {how.cta} <span aria-hidden>→</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
