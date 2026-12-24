"use client";

import { useEffect, useState } from "react";
import { offer, offerLive } from "@/content/copy";
import { OfferLink } from "./OfferLink";

const DISMISS_KEY = "c6-offer-banner-dismissed";

/** Slim, dismissible strip under the header announcing the New Year offer. */
export function OfferBanner({ home }: { home: string }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    try { setHidden(localStorage.getItem(DISMISS_KEY) === "1"); } catch { setHidden(false); }
  }, []);
  if (!offerLive() || hidden) return null;
  const close = () => {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch {}
    setHidden(true);
  };
  return (
    <div className="relative border-b border-lime/25 bg-lime/[0.08]">
      <div className="container-c6 flex items-center gap-3 py-2 pr-10 text-xs leading-snug sm:text-sm">
        <p className="text-chalk/85">
          <span className="font-semibold text-lime">{offer.stripName}:</span> {offer.strip}{" "}
          <OfferLink href={`${home}#contact`} location="offer_banner" className="whitespace-nowrap font-semibold text-lime underline underline-offset-2">
            {offer.stripCta} <span aria-hidden>→</span>
          </OfferLink>
        </p>
        <button type="button" onClick={close} aria-label="Dismiss offer" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-chalk/60 hover:text-chalk">✕</button>
      </div>
    </div>
  );
}
