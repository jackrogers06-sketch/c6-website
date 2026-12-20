import { hero } from "@/content/copy";

/** Periodic-table tile for carbon (C, 6), from the updated page design. */
export function ElementTile() {
  const e = hero.element;
  return (
    <div
      role="img"
      aria-label={`Carbon, element ${e.number}. ${e.line}`}
      className="relative aspect-square w-full max-w-sm border-[3px] border-lime bg-ink/60 p-6 shadow-[0_0_80px_-20px_rgb(198_246_91/0.45)] sm:p-8"
    >
      <div aria-hidden className="flex items-start justify-between font-display">
        <span className="text-2xl font-semibold text-lime sm:text-3xl">{e.number}</span>
        <span className="text-base text-chalk/60 sm:text-lg">{e.mass}</span>
      </div>
      <p aria-hidden className="mt-2 font-display text-[clamp(7rem,14vw,10rem)] font-semibold leading-none text-lime">{e.symbol}</p>
      <div aria-hidden className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
        <p className="font-display text-2xl font-semibold">{e.name}</p>
        <p className="mt-1 text-sm text-chalk/65">{e.line}</p>
      </div>
    </div>
  );
}
