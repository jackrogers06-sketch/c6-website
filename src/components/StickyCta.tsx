"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";

/**
 * Mobile-only bar pinned to the bottom of the screen once the visitor scrolls
 * past the hero. Hidden while the enquiry form itself is on screen.
 */
export function StickyCta({ href, label, note }: { href: string; label: string; note: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let formVisible = false;
    const form = document.getElementById("contact");
    const io = form ? new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }, { threshold: 0.1 }) : null;
    if (form && io) io.observe(form);
    function update() { setShow(window.scrollY > 700 && !formVisible); }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", update); io?.disconnect(); };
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
