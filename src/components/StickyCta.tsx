"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";

/**
 * Mobile-only bar pinned to the bottom of the screen whenever the hero's own
 * buttons aren't on screen, so a call to action is always in reach. Hidden
 * while the hero buttons or the enquiry form itself are on screen.
 */
export function StickyCta({ href, label, note }: { href: string; label: string; note: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const form = document.getElementById("contact");
    const heroCtas = document.getElementById("hero-ctas");
    const update = () => setShow(![...seen.values()].some(Boolean));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting);
      update();
    }, { threshold: 0.1 });
    for (const el of [form, heroCtas]) if (el) { seen.set(el, false); io.observe(el); }
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-chalk/10 bg-ink/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <a
        href={href}
        tabIndex={show ? 0 : -1}
        onClick={() => track("employer_cta_click", { cta_location: "sticky_mobile" })}
        className="btn-lime w-full justify-center text-base"
      >
        {label} <span aria-hidden>→</span>
      </a>
      <p className="mt-1.5 text-center text-xs text-chalk/60">{note}</p>
    </div>
  );
}
