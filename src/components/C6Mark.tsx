/**
 * PLACEHOLDER MARK — replace with the supplied C6 logo artwork.
 * The brief asks for the provided square C6 mark with a widened border, used
 * separately from the tagline, never redrawn. No artwork was supplied, so this
 * renders a simple text "C6" in a square and is flagged with data-placeholder.
 * To swap: put the SVG in /public/brand/c6-mark.svg and render an <img> here.
 */
export function C6Mark({ size = 40, className = "", tone = "lime" }: { size?: number; className?: string; tone?: "lime" | "ink" }) {
  const colour = tone === "lime" ? "border-lime text-lime" : "border-ink text-ink";
  return (
    <span
      data-placeholder="c6-logo"
      role="img"
      aria-label="C6"
      className={`inline-flex shrink-0 items-center justify-center border-[3px] font-display font-bold leading-none ${colour} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42, borderWidth: Math.max(3, size * 0.075) }}
    >
      C6
    </span>
  );
}
