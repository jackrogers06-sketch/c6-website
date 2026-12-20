import { heroStats } from "@/content/copy";

/** Sourced research stats beside the hero headline. */
export function HeroStats() {
  return (
    <aside aria-labelledby="hero-stats-title" className="card-premium w-full rounded-3xl p-7 shadow-[0_40px_120px_-40px_rgb(143_249_3/0.35)] sm:p-8">
      <h2 id="hero-stats-title" className="eyebrow text-chalk/60">{heroStats.title}</h2>
      <dl className="mt-6 divide-y divide-chalk/10">
        {heroStats.items.map((s) => (
          <div key={s.value} className="py-5 first:pt-0 last:pb-0">
            <dt className="font-display text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-lime">{s.value}</dt>
            <dd className="mt-2">
              <p className="leading-snug text-chalk/85">{s.label}</p>
              <a href={s.href} target="_blank" rel="noopener" className="mt-1.5 inline-block text-xs text-chalk/55 underline underline-offset-4 hover:text-lime">
                Source: {s.source}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
