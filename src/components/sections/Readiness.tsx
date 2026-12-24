import { readiness } from "@/content/copy";
import { Orb } from "../Orb";
import { ReadinessQuiz } from "../ReadinessQuiz";

export function Readiness({ home }: { home: string }) {
  return (
    <section id="readiness" aria-labelledby="readiness-title" className="relative overflow-hidden">
      <div className="container-c6 grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-4">
          <p className="eyebrow text-lime">{readiness.eyebrow}</p>
          <h2 id="readiness-title" className="mt-6 text-[clamp(2.75rem,5.5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">{readiness.headline}</h2>
          <p className="mt-6 text-lg leading-relaxed text-chalk/75">{readiness.intro}</p>
          <p className="mt-6 text-sm text-chalk/50">{readiness.note}</p>
          <Orb className="mx-auto mt-14 w-48 sm:w-60 lg:mx-0 lg:mt-12 lg:w-56" />
        </div>
        <div className="lg:col-span-8">
          <ReadinessQuiz home={home} />
        </div>
      </div>
    </section>
  );
}
