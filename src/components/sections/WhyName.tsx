import { whyName } from "@/content/copy";

export function WhyName() {
  return (
    <section aria-labelledby="name-title" className="relative overflow-hidden border-b border-chalk/10">
      <div className="container-c6 grid items-center gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <p
          aria-hidden
          className="font-display text-[clamp(8rem,22vw,16rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--color-lime)] lg:col-span-4"
        >
          C6
        </p>
        <div className="lg:col-span-8">
          <p className="eyebrow text-lime">{whyName.eyebrow}</p>
          <h2 id="name-title" className="mt-6 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.03em]">
            {whyName.headline}
            <br />
            {whyName.headlineAccent}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">{whyName.body}</p>
          <a href="#story" className="mt-8 inline-flex items-center gap-2 font-display font-medium text-lime underline underline-offset-8 hover:text-white">
            {whyName.link} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
