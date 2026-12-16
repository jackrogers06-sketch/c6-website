import { founder, story } from "@/content/copy";
import { ApprovalTag } from "../ApprovalTag";

/**
 * Editorial moment: a 1996 / 2026 typographic timeline. Text only, with
 * original geometric graphics — no disaster or attack imagery. If genuine
 * founder photography or licensed cricket imagery is supplied, add it here.
 */
export function Story({ showFounder, isPreview }: { showFounder: boolean; isPreview: boolean }) {
  return (
    <section id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="glow absolute -right-60 top-[40%] h-[700px] w-[700px]" />
      <div className="container-c6 relative py-20 lg:py-32">
        <p className="eyebrow text-lime">{story.eyebrow}</p>
        <h2 id="story-title" className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] sm:text-7xl">{story.headline}</h2>

        <ol className="mt-16 space-y-16 lg:mt-24 lg:space-y-24">
          {story.chapters.map((c, i) => (
            <li key={c.year} className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p
                  className={`font-display text-[clamp(5rem,18vw,12rem)] font-semibold leading-[0.8] tracking-[-0.05em] ${
                    i === story.chapters.length - 1 ? "text-lime" : "text-transparent [-webkit-text-stroke:1.5px_var(--color-chalk)]"
                  }`}
                >
                  {c.year}
                </p>
              </div>
              <div className="space-y-6 text-lg leading-relaxed text-chalk/80 lg:col-span-6 lg:col-start-7 lg:pt-6">
                {c.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
            </li>
          ))}
        </ol>

        {showFounder && (
          <figure className="mt-20 grid gap-8 card-premium rounded-3xl p-8 [--color-ink:#000] sm:p-12 lg:mt-28 lg:grid-cols-12">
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
