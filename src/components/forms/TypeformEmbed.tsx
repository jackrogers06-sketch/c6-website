"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { QUIZ_CARRY_EVENT, QUIZ_CARRY_KEY, type QuizCarry } from "@/lib/readiness";
import { OFFER_CARRY_EVENT, OFFER_CARRY_KEY, OFFER_SOURCE } from "@/lib/offer";
import { offer as offerCopy, offerLive } from "@/content/copy";

const SCRIPT = "https://embed.typeform.com/next/embed.js";
type TF = { tf?: { load?: () => void } };

/**
 * Typeform's official inline embed. Campaign parameters on the page URL are
 * passed through as hidden fields. With withQuiz, a readiness-check result is
 * shown above the form, where the visitor can remove it, and is sent as hidden
 * fields only when they submit the form.
 */
export function TypeformEmbed({ formId, event, title, source, withQuiz = false }: {
  formId: string;
  event: "employer_enquiry_submitted" | "talent_application_submitted";
  title: string;
  source: string;
  withQuiz?: boolean;
}) {
  const handler = `c6TypeformSubmit_${formId}`;
  const [quiz, setQuiz] = useState<QuizCarry | null>(null);
  const [offer, setOffer] = useState(false);

  useEffect(() => {
    if (!withQuiz || !offerLive()) return;
    const read = () => { try { setOffer(sessionStorage.getItem(OFFER_CARRY_KEY) === OFFER_SOURCE); } catch {} };
    read();
    window.addEventListener(OFFER_CARRY_EVENT, read);
    return () => window.removeEventListener(OFFER_CARRY_EVENT, read);
  }, [withQuiz]);

  useEffect(() => {
    if (!withQuiz) return;
    try { const saved = sessionStorage.getItem(QUIZ_CARRY_KEY); if (saved) setQuiz(JSON.parse(saved)); } catch {}
    const on = (e: Event) => setQuiz((e as CustomEvent<QuizCarry>).detail);
    window.addEventListener(QUIZ_CARRY_EVENT, on);
    return () => window.removeEventListener(QUIZ_CARRY_EVENT, on);
  }, [withQuiz]);

  const clean = (v: string) => v.replace(/[,=]/g, " ").trim();
  const hidden = quiz
    ? `source=${offer ? OFFER_SOURCE : "quiz"},level=${clean(quiz.level)},weakest_area=${clean(quiz.weakest_area)},next_role=${clean(quiz.next_role)}`
    : `source=${offer ? OFFER_SOURCE : source}`;

  useEffect(() => {
    (window as unknown as Record<string, () => void>)[handler] = () => track(event);
    if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      document.body.appendChild(s);
    } else {
      (window as unknown as TF).tf?.load?.();
    }
  }, [handler, event, hidden]);

  const remove = () => {
    try { sessionStorage.removeItem(QUIZ_CARRY_KEY); } catch {}
    setQuiz(null);
  };

  return (
    <div>
      {offer && (
        <p className="mb-4 rounded-2xl border border-lime/40 bg-lime/[0.06] p-4 text-sm text-chalk/85">{offerCopy.formNote}</p>
      )}
      {quiz && (
        <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-teal/40 bg-teal/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-teal">From your AI readiness check</p>
            <p className="mt-1 text-sm text-chalk/85">
              Level: <strong className="text-chalk">{quiz.level}</strong> · Fix first: <strong className="text-chalk">{quiz.weakest_area}</strong>
              {quiz.next_role && <> · Next role: <strong className="text-chalk">{quiz.next_role}</strong></>}
            </p>
            <p className="mt-1 text-xs text-chalk/60">Sent with your enquiry only when you submit the form.</p>
          </div>
          <button type="button" onClick={remove} className="self-start rounded-full border border-chalk/25 px-4 py-2 text-sm text-chalk/80 hover:border-lime hover:text-lime sm:self-center">
            Remove
          </button>
        </div>
      )}
      <div className="card-premium overflow-hidden rounded-3xl">
        <div
          key={hidden}
          data-tf-widget={formId}
          data-tf-inline-on-mobile
          data-tf-iframe-props={`title=${title}`}
          data-tf-transitive-search-params="utm_source,utm_medium,utm_campaign,utm_term,utm_content"
          data-tf-hidden={hidden}
          data-tf-on-submit={handler}
          data-tf-medium="c6-website"
          style={{ width: "100%", height: 640 }}
        />
        <noscript><p className="p-6 text-chalk/80">Please turn on JavaScript to use this form.</p></noscript>
      </div>
    </div>
  );
}
