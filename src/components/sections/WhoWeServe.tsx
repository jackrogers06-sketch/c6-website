import { serve } from "@/content/copy";

export function WhoWeServe() {
  return (
    <section aria-labelledby="serve-title" className="on-light bg-chalk text-ink">
      <div className="container-c6 grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <p className="eyebrow text-ink/70">{serve.eyebrow}</p>
          <h2 id="serve-title" className="mt-6 text-[clamp(2.5rem,5.5vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{serve.headline}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{serve.body}</p>
        </div>
        <ul className="flex flex-wrap content-start gap-3 lg:col-span-5 lg:col-start-8 lg:pt-10">
          {serve.industries.map((ind) => (
            <li key={ind} className="rounded-full border border-ink/20 px-5 py-2.5 font-display text-ink">{ind}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
