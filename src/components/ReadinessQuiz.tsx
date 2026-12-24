"use client";

import Link from "next/link";
import { useState } from "react";
import { readiness } from "@/content/copy";
import { track } from "@/lib/analytics";
import { QUIZ_CARRY_EVENT, QUIZ_CARRY_KEY, scoreReadiness, type QuizCarry } from "@/lib/readiness";

/**
 * AI readiness check: 8 scored questions in 4 areas, then an unscored goal
 * question. The result (level, area bars, weakest area, two roles) shows at
 * once. Answers stay in the browser; only if the visitor clicks through and
 * then submits the enquiry form are the level, weakest area and next role sent.
 */
export function ReadinessQuiz({ home }: { home: string }) {
  const scored = readiness.questions.length;
  const total = scored + 1; // + goal question
  const [step, setStep] = useState(-1); // -1 intro, 0..total-1 questions, total = result
  const [answers, setAnswers] = useState<number[]>([]);

  const isGoal = step === scored;
  const q = isGoal
    ? { q: readiness.goal.q, options: readiness.goal.options.map((o) => o.label), area: "Your next step" }
    : readiness.questions[step];
  const result = step === total ? scoreReadiness(answers) : null;
  const level = result ? readiness.levels[result.levelIndex] : null;

  const choose = (value: number) => {
    const next = [...answers.slice(0, step), value];
    setAnswers(next);
    if (step + 1 === total) track("readiness_completed", { level: readiness.levels[scoreReadiness(next).levelIndex].name.toLowerCase() });
    setStep(step + 1);
  };

  const carryToForm = () => {
    if (!result || !level) return;
    const carry: QuizCarry = {
      level: level.name,
      weakest_area: result.weakest ?? "None",
      next_role: readiness.goal.options[answers[scored]]?.role ?? "",
    };
    try { sessionStorage.setItem(QUIZ_CARRY_KEY, JSON.stringify(carry)); } catch {}
    window.dispatchEvent(new CustomEvent(QUIZ_CARRY_EVENT, { detail: carry }));
    track("employer_cta_click", { cta_location: `readiness_${level.name.toLowerCase()}` });
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-chalk/10 bg-ink p-6 shadow-[0_40px_120px_-60px_rgb(143_249_3/0.45)] sm:p-10" aria-live="polite">
      <div aria-hidden className="glow absolute -right-40 -top-40 h-[520px] w-[520px] opacity-60" />

      {step === -1 && (
        <div className="relative">
          <p className="font-display text-sm text-chalk/60">{readiness.minutes}</p>
          <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="The four levels">
            {readiness.levels.map((l, i) => (
              <li key={l.name} className="rounded-2xl border border-chalk/10 p-3 sm:p-4">
                <span className="block h-1.5 rounded-full bg-lime" style={{ opacity: 0.25 + i * 0.25 }} />
                <span className="mt-3 block font-display text-sm font-semibold sm:text-base">{l.name}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-chalk/60">Four areas: {readiness.areas.join(", ")}.</p>
          <button type="button" onClick={() => { setAnswers([]); setStep(0); track("readiness_started"); }} className="btn-lime mt-8 text-base">
            {readiness.start} <span aria-hidden>→</span>
          </button>
        </div>
      )}

      {step >= 0 && step < total && (
        <div className="relative" key={step}>
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-sm text-chalk/60">Question {step + 1} of {total} · <span className="text-teal">{q.area}</span></p>
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="text-sm text-chalk/60 underline underline-offset-4 hover:text-lime">Back</button>
            )}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-chalk/10" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} aria-label="Progress">
            <div className="h-full rounded-full bg-gradient-to-r from-teal to-lime transition-[width] duration-500" style={{ width: `${(step / total) * 100}%` }} />
          </div>
          <h3 className="mt-8 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] motion-safe:animate-rise">{q.q}</h3>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {q.options.map((o, i) => (
              <li key={o}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={answers[step] === i}
                  className={`group flex h-full w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left text-lg transition duration-200 hover:-translate-y-0.5 hover:border-lime hover:bg-lime/[0.06] focus-visible:border-lime ${answers[step] === i ? "border-lime bg-lime/[0.08]" : "border-chalk/15"}`}
                >
                  <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-chalk/20 font-display text-sm text-chalk/70 transition group-hover:border-lime group-hover:bg-lime group-hover:text-black">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {o}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result && level && (
        <div className="relative motion-safe:animate-rise">
          <p className="eyebrow text-lime">{readiness.resultLabel}</p>
          <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
            <h3 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.045em]">{level.name}</h3>
            <p className="pb-2 font-display text-lg text-chalk/60">Level {result.levelIndex + 1} of 4 · {result.total}/24</p>
          </div>
          <ol className="mt-6 grid grid-cols-4 gap-2" aria-hidden>
            {readiness.levels.map((l, i) => (
              <li key={l.name}>
                <span className={`block h-2 rounded-full transition-colors duration-700 ${i <= result.levelIndex ? "bg-lime" : "bg-chalk/10"}`} />
                <span className={`mt-2 hidden text-sm sm:block ${i === result.levelIndex ? "text-chalk" : "text-chalk/50"}`}>{l.name}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-chalk/80">{level.summary}</p>

          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-chalk/60">{readiness.areasLabel}</p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {readiness.areas.map((a) => (
              <div key={a}>
                <div className="flex justify-between text-sm">
                  <dt className={a === result.weakest ? "font-medium text-chalk" : "text-chalk/70"}>{a}</dt>
                  <dd className="text-chalk/60">{result.areaScores[a]}/6</dd>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-chalk/10" aria-hidden>
                  <div className={`h-full rounded-full ${a === result.weakest ? "bg-teal" : "bg-lime"}`} style={{ width: `${(result.areaScores[a] / 6) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-2xl border border-teal/40 bg-teal/[0.06] p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-teal">{readiness.fixLabel}{result.weakest ? `: ${result.weakest}` : ""}</p>
            <p className="mt-2 text-lg leading-relaxed text-chalk/85">{result.weakest ? readiness.fixes[result.weakest].text : readiness.allStrong}</p>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-chalk/60">{readiness.rolesLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {result.roles.map((r) => (
              <li key={r.slug}>
                <Link href={`/hiring/${r.slug}`} className="inline-flex items-center gap-2 rounded-full border border-lime/50 px-4 py-2 font-display text-sm font-medium text-lime transition hover:bg-lime hover:text-black">
                  {r.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={`${home}#contact`} onClick={carryToForm} className="btn-lime text-base">
              {readiness.cta} <span aria-hidden>→</span>
            </a>
            <button type="button" onClick={() => { setAnswers([]); setStep(0); track("readiness_started"); }} className="text-sm text-chalk/70 underline underline-offset-4 hover:text-lime">
              {readiness.retake}
            </button>
          </div>
          <p className="mt-3 text-sm text-chalk/60">{readiness.ctaNote}</p>
          <p className="mt-2 text-xs text-chalk/50">{readiness.carryNote}</p>
        </div>
      )}
    </div>
  );
}
