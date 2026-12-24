import { industries } from "@/content/copy";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="on-light bg-chalk text-ink">
      <div className="container-c6 py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-ink/70">{industries.eyebrow}</p>
            <h2 id="industries-title" className="mt-6 text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{industries.headline}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-ink/75 lg:col-span-5">{industries.body}</p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {industries.groups.map((g, gi) => (
            <div key={g.title} className={gi === 0 ? "lg:col-span-5" : "lg:col-span-7"}>
              <h3 className="flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.18em] text-ink/70">
                <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${gi === 0 ? "bg-ink" : "bg-lime ring-1 ring-ink/40"}`} />
                {g.title}
              </h3>
              {"lead" in g && g.lead && (
                <div className="mt-6 rounded-2xl border border-ink/15 bg-white/60 p-6">
                  <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">{g.lead.heading}</p>
                  <p className="mt-3 leading-relaxed text-ink/75">{g.lead.body}</p>
                </div>
              )}
              <ul className={`mt-6 grid gap-3 ${gi === 0 ? "" : "sm:grid-cols-2"}`}>
                {g.items.map((i, ii) => (
                  <li key={i.name} className={`rounded-2xl p-6 ${gi > 0 && ii === g.items.length - 1 && g.items.length % 2 ? "sm:col-span-2 " : ""}${gi === 0 ? "bg-white shadow-[0_24px_60px_-44px_rgb(16_24_32/0.5)]" : "bg-ink text-chalk"}`}>
                    <p className="font-display text-2xl font-semibold">{i.name}</p>
                    <p className={`mt-2 leading-relaxed ${gi === 0 ? "text-ink/70" : "text-chalk/70"}`}>{i.help}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-8">
          <span className="eyebrow text-ink/75">{industries.alsoLabel}</span>
          {industries.also.map((a) => (
            <span key={a} className="rounded-full border border-ink/20 px-4 py-2 font-display">{a}</span>
          ))}
          <span className="rounded-full bg-ink px-4 py-2 font-display text-lime">And beyond</span>
        </div>
      </div>
    </section>
  );
}
