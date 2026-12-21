import { aiTools, intelligence, research } from "@/content/copy";
import { AiToolMark, aiToolColour } from "../AiToolMark";
import { LightUp } from "../LightUp";

export function Intelligence() {
  return (
    <section aria-labelledby="intelligence-title" className="on-light bg-chalk text-ink">
      <div className="container-c6 py-24 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-ink/70">{intelligence.eyebrow}</p>
            <h2 id="intelligence-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {intelligence.headline}<br />
              <span className="text-ink/55">{intelligence.headlineAccent}</span>
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-ink/75 lg:col-span-4">{intelligence.intro}</p>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {intelligence.cases.map((c) => (
            <li key={c.area} className="group flex flex-col rounded-3xl bg-white p-7 shadow-[0_1px_0_rgb(16_24_32/0.06),0_24px_60px_-40px_rgb(16_24_32/0.4)] transition duration-300 ease-out hover:-translate-y-1.5 hover:bg-ink hover:text-chalk hover:shadow-[0_0_0_2px_var(--color-lime),0_30px_80px_-30px_rgb(143_249_3/0.55)] motion-reduce:hover:translate-y-0">
              <p className="inline-flex self-start rounded-full bg-ink px-3 py-1 font-display text-xs font-medium uppercase tracking-[0.14em] text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-black">{c.area}</p>
              <p className="mt-6 text-lg leading-relaxed">{c.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold">{aiTools.label}</h3>
            {aiTools.groups.map((grp, gi) => (
              <div key={grp.label} className="mt-6">
                <h4 className="eyebrow text-ink/70">{grp.label}</h4>
                <LightUp>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {grp.tools.map((t, i) => (
                      <li
                        key={t.name}
                        style={{ "--brand": aiToolColour[t.name], "--d": `${(gi * 5 + i) * 90}ms` } as React.CSSProperties}
                        className="lit-any flex items-center gap-3 rounded-2xl border border-ink/15 bg-white px-5 py-3 text-ink/70 hover:text-[var(--brand)]"
                      >
                        <span className="lit-mark empty:hidden"><AiToolMark name={t.name} /></span>
                        <span className="font-display text-xl font-bold">{t.name}</span>
                        {t.maker && <span className="text-xs text-ink/70">{t.maker}</span>}
                      </li>
                    ))}
                  </ul>
                </LightUp>
              </div>
            ))}
            <p className="mt-3 text-xs text-ink/70">{aiTools.disclaimer}</p>
          </div>
          <div className="lg:col-span-7">
            <h3 className="eyebrow text-ink/75">{intelligence.researchLabel}</h3>
            <dl className="mt-5 grid gap-6 sm:grid-cols-3">
              {research.map((r) => (
                <div key={r.value}>
                  <dt className="font-display text-5xl font-semibold tracking-[-0.04em]">{r.value}</dt>
                  <dd className="mt-2 text-sm leading-snug text-ink/75">
                    {r.label}
                    <a href={r.href} target="_blank" rel="noopener" className="mt-1 block text-xs text-ink/70 underline underline-offset-4 hover:text-ink">
                      {r.source}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
