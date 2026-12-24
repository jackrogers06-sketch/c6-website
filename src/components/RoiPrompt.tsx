"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";

const KEY = "c6-roi-prompt-dismissed";

/**
 * A small, easy-to-dismiss card offering the ROI breakdown once a visitor has
 * read about half the page. Desktop only (never on phones), shown at most once
 * per browser session, and hidden whenever the calculator or the enquiry form
 * is on screen so it never covers either.
 */
export function RoiPrompt({ home }: { home: string }) {
  const [show, setShow] = useState(false);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const onScreen = (id: string) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return !!r && r.top < window.innerHeight && r.bottom > 0;
    };
    let triggered = !!sessionStorage.getItem(KEY);
    if (triggered) return;
    const onScroll = () => {
      const covering = onScreen("calculator") || onScreen("contact");
      setBlocked(covering);
      if (triggered) return;
      const depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (depth > 0.55 && !covering) {
        triggered = true;
        setShow(true);
        sessionStorage.setItem(KEY, "shown");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show || blocked) return null;
  const close = () => setShow(false);
  return (
    <aside
      aria-label="Your ROI breakdown"
      className="fixed bottom-6 right-6 z-40 w-[22rem] rounded-3xl border border-lime/30 bg-ink/95 p-6 shadow-2xl backdrop-blur-xl motion-safe:animate-rise"
    >
      <button type="button" onClick={close} aria-label="Dismiss" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-chalk/60 hover:bg-chalk/10 hover:text-chalk">
        <span aria-hidden className="text-xl leading-none">×</span>
      </button>
      <p className="eyebrow text-lime">Your numbers</p>
      <p className="mt-3 pr-6 font-display text-xl font-semibold leading-snug">What would C6 save you? Get a personalised ROI breakdown on your free assessment.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`${home}#contact`} onClick={() => { track("employer_cta_click", { cta_location: "roi_prompt" }); close(); }} className="btn-lime px-5 py-2.5 text-sm">Book free assessment</a>
        <a href="/how-it-works#calculator" onClick={close} className="inline-flex items-center px-2 py-2.5 text-sm text-chalk/80 underline underline-offset-4 hover:text-lime">Try the calculator</a>
      </div>
    </aside>
  );
}
