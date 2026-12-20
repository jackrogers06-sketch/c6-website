"use client";

import { useEffect, useRef } from "react";

/**
 * Sets data-lit on its wrapper once it scrolls into view, so brand colours
 * can light up (see .lit-any / .lit-touch in globals.css). Stays lit.
 */
export function LightUp({ children, className = "", threshold = 0.35 }: { children: React.ReactNode; className?: string; threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        el.dataset.lit = "true";
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return <div ref={ref} className={className}>{children}</div>;
}
