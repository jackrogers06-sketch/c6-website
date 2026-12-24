import Link from "next/link";
import { blockers } from "@/content/copy";

/**
 * "Sound familiar?": the blockers buyers recognise, each paired with the C6
 * role that removes it. Rows light up on hover/focus; each links to that role's hiring guide.
 */
const listClass =
  "mt-16 grid gap-px overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/10 lg:grid-cols-3";

function Item({ b, i }: { b: (typeof blockers.items)[number]; i: number }) {
  return (
    <li className="bg-black">
      <Link
        href={`/hiring/${b.slug}`}
        className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-ink focus-visible:bg-ink lg:p-9"
      >
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-lime via-teal to-transparent transition-transform duration-500 group-hover:scale-x-100"
        />
        <span className="font-display text-sm text-chalk/50">0{i + 1}</span>
        <span className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-chalk/90">
          “{b.blocker}”
        </span>
        <span className="mt-6 flex items-start gap-3 border-t border-chalk/10 pt-5">
          <span className="mt-0.5 shrink-0 rounded-full bg-lime px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
            {blockers.fixLabel}
          </span>
          <span className="leading-relaxed text-chalk/75 transition-colors group-hover:text-chalk">
            {b.fix}
          </span>
        </span>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-medium text-teal">
          Hiring guide: {b.role}
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </li>
  );
}

export function Blockers() {
  return (
    <section
      id="blockers"
      aria-labelledby="blockers-title"
      className="relative overflow-hidden bg-black"
    >
      <div
        aria-hidden
        className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black_10%,transparent_65%)]"
      />
      <div className="container-c6 relative py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{blockers.eyebrow}</p>
            <h2
              id="blockers-title"
              className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em]"
            >
              {blockers.headline}
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-5">
            {blockers.intro}
          </p>
        </div>

        <ul className={listClass}>
          {blockers.items.slice(0, blockers.shown).map((b, i) => (
            <Item key={b.blocker} b={b} i={i} />
          ))}
        </ul>
        <details className="group/more">
          <summary className="mt-6 inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-chalk/25 px-5 py-2.5 font-display text-sm font-medium text-chalk hover:border-lime hover:text-lime [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">{blockers.more}</span>
            <span className="hidden group-open/more:inline">
              {blockers.less}
            </span>
            <span
              aria-hidden
              className="transition-transform group-open/more:rotate-180"
            >
              ↓
            </span>
          </summary>
          <ul className={`${listClass.replace("mt-16", "mt-6")}`}>
            {blockers.items.slice(blockers.shown).map((b, i) => (
              <Item key={b.blocker} b={b} i={i + blockers.shown} />
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
