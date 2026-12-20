"use client";

import { useEffect, useRef } from "react";

/**
 * The "How C6 works" explainer. Nothing downloads until it nears the viewport
 * (preload="none" plus a poster); it then plays muted while in view and pauses
 * when scrolled away. Controls let visitors replay or go full screen.
 * Reduced-motion visitors get the poster and press play themselves.
 */
export function ExplainerVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      preload="none"
      muted
      playsInline
      loop
      controls
      aria-label={label}
      width={1920}
      height={1080}
      className="aspect-video h-auto w-full rounded-3xl border border-chalk/10 bg-black"
    />
  );
}
