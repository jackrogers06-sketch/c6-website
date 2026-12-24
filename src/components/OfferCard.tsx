import { offer, offerLive } from "@/content/copy";
import { OfferLink } from "./OfferLink";

/** The New Year offer with its conditions, for pricing and the final call to action. */
export function OfferCard({ home, location, tone = "dark" }: { home: string; location: string; tone?: "dark" | "light" }) {
  if (!offerLive()) return null;
  const light = tone === "light";
  return (
    <div className={`flex flex-col gap-5 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10 ${light ? "bg-black text-chalk" : "border border-lime/40 bg-lime/[0.06]"}`}>
      <div>
        <p className="eyebrow text-lime">{offer.name}</p>
        <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{offer.headline}</p>
        <p className="mt-2 text-chalk/75">{offer.terms}{offer.ends ? ` Offer ends ${offer.ends}.` : ""}</p>
      </div>
      <OfferLink href={`${home}#contact`} location={location} className="btn-lime shrink-0 justify-center">
        {offer.cta} <span aria-hidden>→</span>
      </OfferLink>
    </div>
  );
}
