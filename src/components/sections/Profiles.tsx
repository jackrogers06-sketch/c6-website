import { profiles, standard } from "@/content/copy";

/** Photos of real C6 people, with no names or roles. Shown away from the sample scorecards so no face is paired with a sample name. */
export function People() {
  return (
    <div className="mt-16">
          <h3 className="font-display text-xl font-semibold">{profiles.people.heading}</h3>
          <ul className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
            {profiles.people.photos.map((src) => (
              <li key={src} className="overflow-hidden rounded-2xl sm:rounded-3xl">
                <img src={src} alt={profiles.people.alt} loading="lazy" decoding="async" width={640} height={800} className="aspect-[4/5] h-full w-full object-cover object-top" />
              </li>
            ))}
          </ul>
    </div>
  );
}


/**
 * Real C6 people (photos only, nothing attached to them) and sample shortlist
 * scorecards, clearly labelled as samples and kept apart from the photos.
 */
export function Profiles() {
  return (
    <section aria-labelledby="profiles-title" className="relative overflow-hidden bg-black">
      <div className="container-c6 py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{profiles.eyebrow}</p>
            <h2 id="profiles-title" className="mt-6 text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{profiles.headline}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-5">{profiles.intro}</p>
        </div>
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {profiles.items.map((p) => (
            <li key={p.role} className="card-premium flex flex-col overflow-hidden rounded-3xl">
              <div className="relative flex flex-1 flex-col p-7">
              <p className="inline-flex self-start rounded-full border border-dashed border-chalk/30 px-3 py-1 font-display text-[11px] uppercase tracking-[0.16em] text-chalk/60">
                {profiles.label}
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-tight">{p.name}</h3>
                  <p className="mt-1 font-display text-lg text-chalk/85">{p.role}</p>
                  <p className="mt-1 text-sm font-medium text-lime">{p.focus}</p>
                  <p className="mt-1 text-sm text-chalk/60">{p.experience}</p>
                </div>
              </div>
              <dl className="mt-6 space-y-2 text-sm">
                {standard.items.map((s, k) => (
                  <div key={s.title} className="flex items-center gap-3">
                    <dt className="w-36 shrink-0 text-chalk/70">{s.title}</dt>
                    <dd className="flex flex-1 gap-1">
                      <span className="sr-only">{p.standard[k]} out of 5</span>
                      {[0, 1, 2, 3, 4].map((n) => (
                        <span key={n} aria-hidden className={`h-1.5 flex-1 rounded-full ${n < p.standard[k] ? "bg-lime" : "bg-chalk/15"}`} />
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 space-y-1.5 text-chalk/80">
                {p.strengths.map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="text-lime">✓</span>{s}</li>)}
              </ul>
              <p className="mt-6 text-xs uppercase tracking-[0.14em] text-chalk/50">Tools</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {p.tools.map((t) => <li key={t} className="rounded-full border border-teal/40 px-3 py-1 text-xs text-teal">{t}</li>)}
              </ul>
              <p className="mt-4 text-sm text-chalk/60">English: {p.english}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-chalk/50">{profiles.note}</p>
      </div>
    </section>
  );
}
