import Image from "next/image";
import { founder, lankaFacts, story, storyPhotos } from "@/content/copy";
import { ApprovalTag } from "../ApprovalTag";
import { Clocks, NetworkGlobe } from "../Globe";
import { SriLankaMap } from "../SriLankaMap";
import { C6Mark } from "../C6Mark";

/**
 * Heritage story. 1996 sits beside a dot-matrix map of Sri Lanka; 2026 beside
 * an interactive globe linking Sri Lanka to the UK. Text-only account of
 * resilience, original graphics, no disaster or attack imagery.
 */
export function Story({ showFounder, isPreview }: { showFounder: boolean; isPreview: boolean }) {
  const [history, cricket, now] = story.chapters;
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
            <ol className="space-y-16">
              {[history, cricket].map((c) => (
                <li key={c.year}>
                  <p className="font-display text-[clamp(4rem,11vw,8rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_var(--color-chalk)]">
                    {c.year}
                  </p>
                  <h3 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">{c.title}</h3>
                  <div className="mt-4 space-y-6 text-lg leading-relaxed text-chalk/80">
                    {c.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                  </div>
                </li>
              ))}
            </ol>
            <figure className="mt-16 border-l-2 border-lime pl-6">
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.015em] text-chalk sm:text-3xl">“{story.quote.text}”</blockquote>
              <figcaption className="mt-5 text-chalk/70"><span className="font-semibold text-chalk">{story.quote.by}</span>, {story.quote.role}</figcaption>
            </figure>
          </div>
          <figure className="lg:sticky lg:top-24 lg:col-span-6">
            <SriLankaMap />
            <figcaption className="mt-2 flex items-center justify-between border-t border-chalk/15 pt-4 text-sm text-chalk/60">
              <span>Sri Lanka</span>
              <span className="font-display">Where our story begins</span>
            </figcaption>
          </figure>
        </div>

        {/* Sri Lanka today: sourced facts */}
        <div className="mt-24 border-t border-chalk/10 pt-16 lg:mt-32">
          <div className="grid gap-8 lg:grid-cols-12">
            <h3 className="eyebrow text-lime lg:col-span-3">{lankaFacts.title}</h3>
            <p className="font-display text-2xl leading-snug lg:col-span-9">{lankaFacts.ties}</p>
          </div>
          <dl className="mt-12 grid gap-10 sm:grid-cols-3">
            {lankaFacts.items.map((f) => (
              <div key={f.value}>
                <dt className="font-display text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-lime">{f.value}</dt>
                <dd className="mt-3 text-chalk/80">
                  {f.label}
                  <a href={f.href} target="_blank" rel="noopener" className="mt-1 block text-xs text-chalk/50 underline underline-offset-4 hover:text-lime">{f.source}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Photos: our team and community in Sri Lanka */}
        <figure className="mt-24 lg:mt-32">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {storyPhotos.items.map((p, i) => (
              <div key={p.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition duration-700 hover:scale-[1.03]" />
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-sm text-chalk/60">{storyPhotos.caption}</figcaption>
        </figure>

        {/* Today: the world */}
        <div className="mt-24 grid items-center gap-12 border-t border-chalk/10 pt-24 lg:mt-36 lg:grid-cols-12 lg:pt-36">
          <figure className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative mx-auto max-w-[680px]">
              <NetworkGlobe label="Globe showing routes from Colombo, Sri Lanka, to London, New York, Dubai, Singapore and Sydney" />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-chalk/15 pt-4 text-sm text-chalk/60">
              <span>Colombo to London, New York, Dubai, Singapore and Sydney</span>
              <span>Drag to turn the globe</span>
            </figcaption>
          </figure>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="font-display text-[clamp(5rem,16vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-lime">{now.year}</p>
            <h3 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">{now.title}</h3>
            <div className="mt-4 space-y-6 text-lg leading-relaxed text-chalk/80">
              {now.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="mt-10 border-t border-chalk/15 pt-8">
              <p className="eyebrow text-chalk/60">Aligned to your working day</p>
              <Clocks className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" />
            </div>
          </div>
        </div>

        {/* The name: carbon, element six */}
        <div className="mt-24 grid items-center gap-10 border-t border-chalk/10 pt-20 lg:mt-32 lg:grid-cols-12">
          <div className="mx-auto w-40 sm:w-52 lg:col-span-3 lg:w-full lg:max-w-[15rem]">
            <C6Mark title="C6: carbon, element six" />
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <p className="eyebrow text-lime">{story.name.eyebrow}</p>
            <h3 className="mt-5 text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">{story.name.headline}</h3>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/80">{story.name.body}</p>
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
