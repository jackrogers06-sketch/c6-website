/**
 * Original geometric graphic: a 6×6 field of squares where a few "multiply"
 * into lime. Pure CSS, decorative, calm under reduced-motion.
 */
const LIT = new Set([0, 7, 14, 21, 28, 35, 5, 10, 15, 20, 25, 30, 8, 9, 26, 27]);

export function MultiplyGrid() {
  return (
    <div aria-hidden className="grid w-full max-w-sm grid-cols-6 gap-2">
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          className={`aspect-square border ${LIT.has(i) ? "border-lime bg-lime motion-safe:animate-rise" : "border-chalk/15"}`}
          style={LIT.has(i) ? { animationDelay: `${300 + (i % 6) * 90 + Math.floor(i / 6) * 60}ms` } : undefined}
        />
      ))}
    </div>
  );
}
