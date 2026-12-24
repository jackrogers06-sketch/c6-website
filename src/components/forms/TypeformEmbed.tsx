"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

const SCRIPT = "https://embed.typeform.com/next/embed.js";

/**
 * Typeform's official inline embed. The form ID comes from server config, so
 * nothing is shown until Jack's form is connected. Campaign parameters on the
 * page URL are passed through to Typeform as hidden fields.
 */
export function TypeformEmbed({ formId, event, title, source }: { formId: string; event: "employer_enquiry_submitted" | "talent_application_submitted"; title: string; source: string }) {
  const handler = `c6TypeformSubmit_${formId}`;

  useEffect(() => {
    (window as unknown as Record<string, () => void>)[handler] = () => track(event);
    if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      document.body.appendChild(s);
    } else {
      (window as unknown as { tf?: { load?: () => void } }).tf?.load?.();
    }
  }, [handler, event]);

  return (
    <div className="card-premium overflow-hidden rounded-3xl">
      <div
        data-tf-widget={formId}
        data-tf-inline-on-mobile
        data-tf-iframe-props={`title=${title}`}
        data-tf-transitive-search-params="utm_source,utm_medium,utm_campaign,utm_term,utm_content"
        data-tf-hidden={`source=${source}`}
        data-tf-on-submit={handler}
        data-tf-medium="c6-website"
        style={{ width: "100%", height: 640 }}
      />
      <noscript><p className="p-6 text-chalk/80">Please turn on JavaScript to use this form.</p></noscript>
    </div>
  );
}
