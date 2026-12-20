import { scenarios, testimonials } from "@/content/copy";

/** Example client scenarios: clearly labelled as illustrative, not real clients or results. */
export function Scenarios() {
  return (
    <section id="scenarios" aria-labelledby="scenarios-title" className="relative overflow-hidden bg-ink">
      <div className="container-c6 py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{scenarios.eyebrow}</p>
            <h2 id="scenarios-title" className="mt-6 text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{scenarios.headline}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-5">{scenarios.intro}</p>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {scenarios.items.map((s) => (
            <li key={s.industry} className="card-premium flex flex-col rounded-3xl p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <p className="rounded-full border border-dashed border-chalk/30 px-3 py-1 font-display text-[11px] uppercase tracking-[0.16em] text-chalk/60">{scenarios.label}</p>
                <p className="rounded-full bg-teal/15 px-3 py-1 font-display text-[11px] uppercase tracking-[0.16em] text-teal">{s.industry}</p>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">{s.company}</h3>
              <p className="mt-3 leading-relaxed text-chalk/75">{s.challenge}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.14em] text-chalk/50">The C6 team</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {s.team.map((t) => <li key={t} className="rounded-full border border-lime/40 px-3 py-1 text-sm text-lime">{t}</li>)}
              </ul>
              <p className="mt-6 text-xs uppercase tracking-[0.14em] text-chalk/50">How it would work</p>
              <ul className="mt-2 space-y-1.5 text-chalk/80">
                {s.plan.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="text-lime">✓</span>{p}</li>)}
              </ul>
              <p className="mt-6 text-xs uppercase tracking-[0.14em] text-chalk/50">What success is measured on</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {s.measures.map((m) => <li key={m} className="rounded-full bg-chalk/5 px-3 py-1 text-xs text-chalk/70">{m}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-chalk/50">{scenarios.note}</p>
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
