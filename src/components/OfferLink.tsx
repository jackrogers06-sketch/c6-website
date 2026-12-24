"use client";

import type { ComponentProps } from "react";
import { TrackedLink } from "./TrackedLink";
import { OFFER_CARRY_EVENT, OFFER_CARRY_KEY, OFFER_SOURCE } from "@/lib/offer";

/** A CTA for the New Year offer: tags the hiring form with source=newyear, then goes to it. */
export function OfferLink({ location, ...rest }: Omit<ComponentProps<typeof TrackedLink>, "event"> & { location: string }) {
  return (
    <TrackedLink
      {...rest}
      event="offer_cta_click"
      location={location}
      onClick={() => {
        try { sessionStorage.setItem(OFFER_CARRY_KEY, OFFER_SOURCE); } catch {}
        window.dispatchEvent(new Event(OFFER_CARRY_EVENT));
      }}
    />
  );
}
