import { founder, story } from "@/content/copy";
import { LONDON_COLOMBO_KM } from "@/lib/globe";
import { ApprovalTag } from "../ApprovalTag";
import { Clocks, Globe } from "../Globe";
import { SriLankaMap } from "../SriLankaMap";

/**
 * Heritage story. 1996 sits beside a dot-matrix map of Sri Lanka; 2026 beside
 * an interactive globe linking Sri Lanka to the UK. Text-only account of
 * resilience, original graphics, no disaster or attack imagery.
 */
export function Story({ showFounder, isPreview }: { showFounder: boolean; isPreview: boolean }) {
  const [then, now] = story.chapters;
  return (
    <section id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="glow absolute -left-60 top-40 h-[760px] w-[760px]" />
      <div className="container-c6 relative py-24 lg:py-36">
        <p className="eyebrow text-lime">{story.eyebrow}</p>
        <h2 id="story-title" className="mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
          {story.headline}
        </h2>

        {/* 1996: the island */}
        <div className="mt-20 grid items-start gap-12 lg:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-[clamp(5rem,16vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_var(--color-chalk)]">
              {then.year}
            </p>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-chalk/80">
              {then.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <figure className="lg:sticky lg:top-24 lg:col-span-6">
            <SriLankaMap />
            <figcaption className="mt-2 flex items-center justify-between border-t border-chalk/15 pt-4 text-sm text-chalk/60">
              <span>Sri Lanka</span>
              <span className="font-display">Where our story begins</span>
            </figcaption>
          </figure>
        </div>

        {/* Today: the world */}
        <div className="mt-24 grid items-center gap-12 border-t border-chalk/10 pt-24 lg:mt-36 lg:grid-cols-12 lg:pt-36">
          <figure className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative mx-auto max-w-[680px]">
              <Globe label={`Globe showing Sri Lanka highlighted and linked to London, about ${LONDON_COLOMBO_KM.toLocaleString("en-GB")} km away`} />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-chalk/15 pt-4 text-sm text-chalk/60">
              <span>London ↔ Colombo · about {LONDON_COLOMBO_KM.toLocaleString("en-GB")} km</span>
              <span>Drag to turn the globe</span>
            </figcaption>
          </figure>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="font-display text-[clamp(5rem,16vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-lime">{now.year}</p>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-chalk/80">
              {now.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="mt-10 border-t border-chalk/15 pt-8">
              <p className="eyebrow text-chalk/60">Aligned to your working day</p>
              <Clocks className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" />
            </div>
          </div>
        </div>

        {showFounder && (
          <figure className="card-premium mt-24 grid gap-8 rounded-3xl p-8 [--color-ink:#000] sm:p-12 lg:mt-36 lg:grid-cols-12">
            <div className="lg:col-span-4">
              {isPreview && <div className="mb-6 text-lime"><ApprovalTag /></div>}
              <p className="eyebrow text-chalk/60">Founder note</p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{founder.headline}</h3>
            </div>
            <blockquote className="space-y-5 text-lg leading-relaxed text-chalk/85 lg:col-span-7 lg:col-start-6">
              {founder.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </blockquote>
            <figcaption className="flex items-center gap-4 lg:col-span-7 lg:col-start-6">
              <span aria-hidden className="h-px w-10 bg-lime" />
              <span><span className="font-display font-medium text-chalk">{founder.signature}</span>, {founder.role}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
