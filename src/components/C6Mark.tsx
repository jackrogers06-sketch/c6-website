/**
 * The C6 logo: a periodic-table tile (6 / C) in electric green with a glowing
 * white edge. Clean SVG rebuilt from the supplied artwork (Dec 2026); the
 * tagline is deliberately not part of the mark. Same geometry as
 * src/app/icon.svg (favicon).
 */
export const C_PATH = "M73.86 35.66A28 28 0 1 0 75.28 68.15L66.19 60.55A16.3 16.3 0 1 1 65.47 44.02Z";

export function C6Mark({ size, className = "", title = "C6" }: { size?: number; className?: string; title?: string; tone?: string }) {
  return (
    <svg
      viewBox="-4 -4 108 108"
      role="img"
      aria-label={title}
      className={`shrink-0 ${size ? "" : "h-auto w-full"} ${className}`}
      width={size}
      height={size}
    >
      <rect x="1.5" y="1.5" width="97" height="97" rx="13" fill="var(--color-lime)" />
      {/* Glowing white edge: a soft wide stroke under a crisp one (no SVG filters, so it renders everywhere). */}
      <rect x="1.5" y="1.5" width="97" height="97" rx="13" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" />
      <rect x="1.5" y="1.5" width="97" height="97" rx="13" fill="none" stroke="#fff" strokeWidth="1.8" />
      <text x="9" y="26" fontFamily="var(--font-space-grotesk), 'Space Grotesk', Arial, sans-serif" fontWeight="600" fontSize="23" fill="#000">6</text>
      <path d={C_PATH} fill="#000" />
    </svg>
  );
}
