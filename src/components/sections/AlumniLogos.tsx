import { alumni } from "@/content/copy";

/**
 * Logo wall of companies Entr Tech alumni have joined. Two slow marquee rows
 * moving in opposite directions; under reduced motion it becomes a static wrap.
 * Names are set as uniform wordmarks so the wall reads as one premium system.
 */
export function AlumniLogos() {
  const half = Math.ceil(alumni.companies.length / 2);
  const rows = [alumni.companies.slice(0, half), alumni.companies.slice(half)];
  const tile = (name: string) => (
    <li
      key={name}
      className="flex h-16 shrink-0 items-center justify-center rounded-2xl border border-chalk/10 bg-chalk/[0.03] px-7 font-display text-xl font-semibold tracking-tight whitespace-nowrap text-chalk/80 sm:h-20 sm:text-2xl"
    >
      {name}
    </li>
  );
  return (
    <section aria-labelledby="alumni-title" className="relative overflow-hidden border-b border-chalk/10 py-20 lg:py-28">
      <div className="container-c6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="alumni-title" className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.03em]">
          {alumni.eyebrow}
        </h2>
        <p className="text-sm text-chalk/60">{alumni.note}</p>
      </div>

      <ul aria-label="Entr Tech credentials" className="container-c6 mt-6 flex flex-wrap gap-2">
        {alumni.credentials.map((c, i) => (
          <li
            key={c}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-medium ${i === 0 ? "bg-lime text-black" : "border border-lime/40 text-chalk"}`}
          >
            {i > 0 && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />}
            {c}
          </li>
        ))}
      </ul>

      {/* Accessible list (also the reduced-motion view) */}
      <ul className="container-c6 mt-12 hidden flex-wrap gap-3 motion-reduce:flex">
        {alumni.companies.map(tile)}
      </ul>

      <div aria-hidden className="mt-12 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:hidden">
        {rows.map((row, i) => (
          <div key={i} className="flex w-max motion-safe:animate-marquee" style={i ? { animationDirection: "reverse", animationDuration: "70s" } : { animationDuration: "55s" }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 gap-4 pr-4">{row.map(tile)}</ul>
            ))}
          </div>
        ))}
      </div>
      <ul className="sr-only motion-reduce:hidden">{alumni.companies.map((n) => <li key={n}>{n}</li>)}</ul>
    </section>
  );
}
