import { coverage } from "@/content/copy";
import { CoverageDiagram } from "../CoverageDiagram";

export function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="glow absolute -left-60 top-0 h-[680px] w-[680px]" />
      <div className="container-c6 relative py-24 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{coverage.eyebrow}</p>
            <h2 id="coverage-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {coverage.headline}
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="text-lg leading-relaxed text-chalk/75">{coverage.body}</p>
          </div>
        </div>

        <div className="mt-14 border-y border-chalk/10 py-8">
          <p className="font-display text-2xl font-semibold sm:text-3xl">{coverage.strap}</p>
          <ul className="mt-5 grid gap-3 text-chalk/80 sm:grid-cols-3">
            {coverage.outcomes.map((o) => (
              <li key={o} className="flex gap-3"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{o}</li>
            ))}
          </ul>
        </div>

        <CoverageDiagram models={coverage.models} note={coverage.note} />
      </div>
    </section>
  );
}
