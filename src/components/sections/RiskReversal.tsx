import { riskReversal } from "@/content/copy";
import { TrackedLink } from "../TrackedLink";
import { OfferCard } from "../OfferCard";

/** Final call to action: the real commitments that take the risk out of trying C6. */
export function RiskReversal({ home }: { home: string }) {
  return (
    <section aria-labelledby="risk-title" className="on-light bg-lime text-black">
      <div className="container-c6 py-20 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{riskReversal.eyebrow}</p>
            <h2 id="risk-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em]">{riskReversal.headline}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-black/80">{riskReversal.body}</p>
            <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="risk_reversal" className="btn-ink mt-8 text-base">
              {riskReversal.cta} <span aria-hidden>→</span>
            </TrackedLink>
          </div>
        </div>
        <div className="mt-14"><OfferCard home={home} location="final_offer" tone="light" /></div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {riskReversal.points.map((p) => (
            <li key={p.title} className="rounded-3xl bg-black/[0.07] p-6">
              <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</p>
              <p className="mt-2 text-black/75">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
