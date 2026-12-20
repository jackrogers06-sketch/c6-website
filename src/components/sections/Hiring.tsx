import { hiring } from "@/content/copy";
import { Claim, isConfirmed } from "../Claim";

export function Hiring({ isPreview }: { isPreview: boolean }) {
  return (
    <section id="how" aria-labelledby="how-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute -left-40 top-20 h-[560px] w-[560px]" />
      <div className="container-c6 relative py-24 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-lime">{hiring.eyebrow}</p>
            <h2 id="how-title" className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {hiring.headline}
              <br />
              <span className="text-lime">{hiring.headlineAccent}</span>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-chalk/75 lg:col-span-4">{hiring.intro}</p>
        </div>

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hiring.steps.map((s, i) => {
            const last = i === hiring.steps.length - 1;
            return (
              <li
                key={s.title}
                className={`flex flex-col rounded-3xl p-7 sm:p-8 ${last ? "on-light bg-lime text-black shadow-[0_30px_80px_-30px_rgb(198_246_91/0.6)]" : "card-premium"}`}
              >
                <span className={`font-display text-5xl font-semibold ${last ? "text-black" : "text-lime"}`}>0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                <p className={`mt-5 leading-relaxed ${last ? "text-black/80" : "text-chalk/75"}`}>
                  <strong className={last ? "text-black" : "text-chalk"}>You:</strong> {s.you}
                </p>
                <p className={`mt-4 leading-relaxed ${last ? "text-black/80" : "text-chalk/75"}`}>
                  <strong className={last ? "text-black" : "text-lime"}>We:</strong> {s.we}
                </p>
              </li>
            );
          })}
        </ol>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-chalk/70">
          {hiring.facts.filter((f) => isPreview || isConfirmed(f)).map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 bg-lime" />
              <Claim text={f} label="Replacement promise, if offered" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
