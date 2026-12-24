import { research } from "@/content/copy";
import { RoiCalculator } from "../RoiCalculator";

export function Calculator({ home }: { home: string }) {
  const pwc = research.find((r) => r.source.startsWith("PwC"))?.href ?? "";
  return (
    <section id="calculator" aria-labelledby="calculator-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute -right-60 top-20 h-[640px] w-[640px]" />
      <div className="container-c6 relative py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-lime">ROI calculator</p>
            <h2 id="calculator-title" className="mt-6 text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              See what you <span className="text-lime">save</span> with C6.
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-4">
            Enter what a hire costs you today and the revenue they generate. See your saving with C6, then, if you like, add your own estimate of an AI uplift.
          </p>
        </div>
        <div className="mt-14"><RoiCalculator home={home} researchHref={pwc} /></div>
      </div>
    </section>
  );
}
