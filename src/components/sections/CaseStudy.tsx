import { caseStudy, testimonials } from "@/content/copy";

/** Real results: the case study and approved testimonials, kept apart from the "how C6 could work" cards. */
export function CaseStudy() {
  return (
    <section id="results" aria-labelledby="case-study-title" className="relative overflow-hidden bg-black">
      <div className="container-c6 py-24 lg:py-32">
        <p className="eyebrow text-lime">Real results</p>
        <div className="mt-8" />
        <article aria-labelledby="case-study-title" className="card-premium rounded-3xl border border-lime/40 p-7 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <p className="rounded-full bg-lime px-3 py-1 font-display text-[11px] font-medium uppercase tracking-[0.16em] text-black">{caseStudy.label}</p>
            <p className="rounded-full bg-teal/15 px-3 py-1 font-display text-[11px] uppercase tracking-[0.16em] text-teal">{caseStudy.tag}</p>
          </div>
          <h3 id="case-study-title" className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.03em]">{caseStudy.headline}</h3>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-chalk/75">{caseStudy.body}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {caseStudy.stats.map((st) => (
              <div key={st.label}>
                <dt className="sr-only">{st.label}</dt>
                <dd className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-lime">{st.value}</dd>
                <dd className="mt-2 text-chalk/75">{st.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-chalk/50">{caseStudy.note}</p>
        </article>
        {testimonials.map((t) => (
          <figure key={t.name} className="mt-16 border-l-2 border-lime pl-6 lg:pl-10">
            <blockquote className="max-w-4xl font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em]">“{t.quote}”</blockquote>
            <figcaption className="mt-5 text-chalk/70"><span className="font-semibold text-chalk">{t.name}</span>, {t.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
