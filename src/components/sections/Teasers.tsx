import Link from "next/link";
import { industries, story, teasers } from "@/content/copy";
import { People } from "./Profiles";

/** Short homepage versions of sections that now live on their own pages. */

export function HowItWorksTeaser() {
  const t = teasers.howItWorks;
  return (
    <section id="approach" aria-labelledby="hiw-teaser-title" className="relative overflow-hidden bg-ink">
      <div className="container-c6 grid gap-8 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-7">
          <p className="eyebrow text-lime">{t.eyebrow}</p>
          <h2 id="hiw-teaser-title" className="mt-6 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{t.headline}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-chalk/75">{t.body}</p>
          <Link href={t.href} className="btn-ghost-dark mt-8 text-base">{t.cta} <span aria-hidden>→</span></Link>
        </div>
      </div>
    </section>
  );
}

export function IndustriesTeaser() {
  const t = teasers.industries;
  const lead = industries.groups.find((g) => "lead" in g && g.lead)?.lead;
  const names = industries.groups.flatMap((g) => g.items.map((i) => i.name));
  return (
    <section aria-labelledby="ind-teaser-title" className="on-light bg-chalk text-ink">
      <div className="container-c6 py-20 lg:py-28">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="ind-teaser-title" className="mt-6 max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{lead?.heading ?? industries.headline}</h2>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{lead.body}</p>}
        <ul className="mt-8 flex flex-wrap gap-2">
          {names.map((n) => <li key={n} className="rounded-full border border-ink/20 px-4 py-1.5 text-sm text-ink/80">{n}</li>)}
        </ul>
        <Link href={t.href} className="btn-ink mt-10 text-base">{t.cta} <span aria-hidden>→</span></Link>
      </div>
    </section>
  );
}

export function StoryTeaser() {
  const t = teasers.story;
  return (
    <section id="story" aria-labelledby="story-teaser-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="glow absolute -left-60 top-10 h-[640px] w-[640px]" />
      <div className="container-c6 relative py-20 lg:py-28">
        <p className="eyebrow text-lime">{t.eyebrow}</p>
        <h2 id="story-teaser-title" className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">{t.headline}</h2>
        <figure className="mt-12 max-w-4xl border-l-2 border-lime pl-6">
          <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.015em] text-chalk sm:text-3xl">“{story.quote.text}”</blockquote>
          <figcaption className="mt-5 text-chalk/70"><span className="font-semibold text-chalk">{story.quote.by}</span>, {story.quote.role}</figcaption>
        </figure>
        <People />
        <Link href={t.href} className="btn-ghost-dark mt-10 text-base">{t.cta} <span aria-hidden>→</span></Link>
      </div>
    </section>
  );
}
