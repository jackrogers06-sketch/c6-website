"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";

const KEY = "c6-roi-prompt-dismissed";

/**
 * A small, easy-to-dismiss card offering the ROI breakdown once a visitor has
 * read about half the page. Shown at most once per browser session; never
 * blocks the page, and stays hidden once dismissed.
 */
export function RoiPrompt({ home }: { home: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const onScroll = () => {
      const depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      const inCalc = document.getElementById("calculator")?.getBoundingClientRect();
      const calcOnScreen = inCalc && inCalc.top < window.innerHeight && inCalc.bottom > 0;
      if (depth > 0.55 && !calcOnScreen) {
        setShow(true);
        sessionStorage.setItem(KEY, "shown");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  const close = () => setShow(false);
  return (
    <aside
      aria-label="Your ROI breakdown"
      className="fixed bottom-28 right-4 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-3xl border border-lime/30 bg-ink/95 p-6 shadow-2xl backdrop-blur-xl motion-safe:animate-rise lg:bottom-6 lg:right-6"
    >
      <button type="button" onClick={close} aria-label="Dismiss" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-chalk/60 hover:bg-chalk/10 hover:text-chalk">
        <span aria-hidden className="text-xl leading-none">×</span>
      </button>
      <p className="eyebrow text-lime">Your numbers</p>
      <p className="mt-3 pr-6 font-display text-xl font-semibold leading-snug">What would C6 save you? Get a personalised ROI breakdown on your free assessment.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`${home}#contact`} onClick={() => { track("employer_cta_click", { cta_location: "roi_prompt" }); close(); }} className="btn-lime px-5 py-2.5 text-sm">Get my breakdown</a>
        <a href={`${home}#calculator`} onClick={close} className="inline-flex items-center px-2 py-2.5 text-sm text-chalk/80 underline underline-offset-4 hover:text-lime">Try the calculator</a>
      </div>
    </aside>
  );
}
