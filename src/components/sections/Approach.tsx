import { contrast, ctas, howItWorks, retention, standard, timeline } from "@/content/copy";
import { ExplainerVideo } from "../ExplainerVideo";
import { ApprovalTag } from "../ApprovalTag";

/**
 * The C6 Standard, how C6 works, and retention. The Standard and the
 * operational-oversight list are proposed commitments: shown (tagged) on
 * preview deployments, and in production only once APPROVED_DELIVERY is set.
 */
export function Approach({ showDelivery, tagDelivery }: { showDelivery: boolean; tagDelivery: boolean }) {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute -right-60 top-40 h-[720px] w-[720px]" />
      <div className="container-c6 relative py-24 lg:py-36">
        <div className="mb-24 rounded-[2rem] border border-chalk/10 bg-chalk/[0.02] p-8 sm:p-12">
          <h2 className="max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.03em]">
            {contrast.headline} <span className="text-lime">{contrast.accent}</span>
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {contrast.items.map((c) => (
              <li key={c.problem}>
                <p className="flex gap-2 text-chalk/50 line-through decoration-chalk/30">{c.problem}</p>
                <p className="mt-3 flex gap-2 text-lg text-chalk"><span aria-hidden className="text-lime">✓</span>{c.answer}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="eyebrow text-lime">{standard.eyebrow}</p>
        {showDelivery ? (
          <>
            <div className="grid gap-8 lg:grid-cols-12">
              <h2 id="approach-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em] lg:col-span-7">
                {standard.headline}
              </h2>
              <div className="flex flex-col justify-end gap-4 lg:col-span-5">
                {tagDelivery && <div className="text-lime"><ApprovalTag label="Proposed framework: awaiting approval" /></div>}
                <p className="text-lg leading-relaxed text-chalk/75">{standard.intro}</p>
              </div>
            </div>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/10 sm:grid-cols-2 lg:grid-cols-3">
              {standard.items.map((s, i) => (
                <li key={s.title} className="bg-ink p-7 sm:p-9">
                  <span className="font-display text-5xl font-semibold text-transparent [-webkit-text-stroke:1px_var(--color-lime)]">0{i + 1}</span>
                  <h3 className="mt-5 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-chalk/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <h2 id="approach-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            {howItWorks.eyebrow}.
          </h2>
        )}

        <div className="mt-24">
          {showDelivery && <h3 className="eyebrow text-chalk/70">{howItWorks.eyebrow}</h3>}
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-lime/60 pt-6">
                <span className="font-display text-sm text-lime">Step {i + 1}</span>
                <h4 className="mt-3 font-display text-2xl font-semibold">{s.title}</h4>
                <p className="mt-2 text-chalk/70">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-sm text-chalk/60">{howItWorks.trainingNote}</p>
          <figure className="mt-14">
            <ExplainerVideo src="/explainer/c6-how-it-works.mp4" poster="/explainer/poster.jpg" label={ctas.explainerLabel} />
            <figcaption className="mt-3 text-sm text-chalk/60">{ctas.explainerLabel}</figcaption>
          </figure>
        </div>

        <div className="mt-24">
          <h3 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1] tracking-[-0.03em]">{timeline.headline}</h3>
          <ol className="relative mt-10 grid gap-6 border-l border-lime/40 pl-6 md:grid-cols-5 md:border-l-0 md:border-t md:pl-0 md:pt-8">
            {timeline.steps.map((t) => (
              <li key={t.when} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-lime shadow-[0_0_12px_rgb(143_249_3)] md:-top-[38px] md:left-0" />
                <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-teal">{t.when}</p>
                <p className="mt-2 text-chalk/80">{t.what}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-28 grid gap-12 border-t border-chalk/10 pt-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-lime">{retention.eyebrow}</p>
            <h3 className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {retention.headline} <span className="text-lime">{retention.headlineAccent}</span>
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-chalk/75">{retention.body}</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
            {retention.points.map((p) => (
              <li key={p.title}>
                <h4 className="font-display text-xl font-semibold">{p.title}</h4>
                <p className="mt-2 leading-relaxed text-chalk/70">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>

        {showDelivery && (
          <div className="mt-14 rounded-3xl border border-chalk/12 bg-chalk/[0.03] p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h4 className="font-display text-2xl font-semibold">{retention.oversightTitle}</h4>
              {tagDelivery && <span className="text-lime"><ApprovalTag label="Operational commitments: awaiting approval" /></span>}
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {retention.oversight.map((o) => (
                <li key={o} className="flex items-center gap-3 text-chalk/85"><span aria-hidden className="text-lime">✓</span>{o}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
