"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { captureUtm, getConsent, setConsent, type Consent } from "@/lib/analytics";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Captures UTMs, shows a consent banner (only if analytics is configured) and loads GTM after consent. */
export function Analytics() {
  const [consent, setState] = useState<Consent | "loading">("loading");

  useEffect(() => {
    captureUtm();
    const sync = () => setState(getConsent());
    sync();
    window.addEventListener("c6:consent", sync);
    return () => window.removeEventListener("c6:consent", sync);
  }, []);

  if (!GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID) || consent === "loading") return null;

  if (consent === "granted") {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    );
  }

  if (consent === "denied") return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-chalk/15 bg-ink p-5 text-sm text-chalk shadow-2xl sm:inset-x-6"
    >
      <p>
        We’d like to use analytics cookies to understand how this site is used. They are off unless you accept.{" "}
        <Link href="/privacy" className="underline underline-offset-4">Privacy notice</Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => setConsent("granted")} className="btn-lime px-4 py-2 text-sm">Accept</button>
        <button type="button" onClick={() => setConsent("denied")} className="btn-ghost-dark px-4 py-2 text-sm">Decline</button>
      </div>
    </div>
  );
}
