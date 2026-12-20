import { support } from "@/content/copy";

export function Support() {
  return (
    <section id="support" aria-labelledby="support-title" className="on-light bg-lime text-black">
      <div className="container-c6 py-24 lg:py-32">
        <p className="eyebrow">{support.eyebrow}</p>
        <h2 id="support-title" className="mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          {support.headline}
        </h2>
        <ul className="mt-14 grid gap-px overflow-hidden border-t border-black/25 sm:grid-cols-2 lg:grid-cols-4">
          {support.points.map((p) => (
            <li key={p.title} className="pt-8 sm:pr-8">
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-black/80">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
