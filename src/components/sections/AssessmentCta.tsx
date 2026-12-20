import { assessment } from "@/content/copy";
import { TrackedLink } from "../TrackedLink";

/** The complimentary workforce & AI assessment offer. Repeated after solutions and before the close. */
export function AssessmentCta({ home, location }: { home: string; location: string }) {
  return (
    <section aria-label={assessment.eyebrow} className="on-light bg-lime text-black">
      <div className="container-c6 grid items-end gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-8">
          <p className="eyebrow">{assessment.eyebrow}</p>
          <h2 className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{assessment.headline}</h2>
        </div>
        <div className="lg:col-span-4">
          <p className="text-lg leading-relaxed text-black/80">{assessment.body}</p>
          <TrackedLink href={`${home}#contact`} event="employer_cta_click" location={location} className="btn-ink mt-8 text-base">
            {assessment.cta} <span aria-hidden>→</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
