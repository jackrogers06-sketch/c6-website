"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Props = ComponentProps<typeof Link> & { event: AnalyticsEvent; location: string };

/** A link that records a CTA click (with where it was clicked, no personal data). */
export function TrackedLink({ event, location, onClick, ...rest }: Props) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track(event, { cta_location: location });
        onClick?.(e);
      }}
    />
  );
}
