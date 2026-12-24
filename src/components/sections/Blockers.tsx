import Link from "next/link";
import { blockers } from "@/content/copy";

/**
 * "Sound familiar?": the blockers buyers recognise, each paired with the C6
 * role that removes it. Rows light up on hover/focus; each links to that role's hiring guide.
 */
export function Blockers() {
  return (
    <section id="blockers" aria-labelledby="blockers-title" className="relative overflow-hidden bg-black">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black_10%,transparent_65%)]" />
      <div className="container-c6 relative py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{blockers.eyebrow}</p>
            <h2 id="blockers-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em]">{blockers.headline}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-5">{blockers.intro}</p>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/10 md:grid-cols-2">
          {blockers.items.map((b, i) => (
            <li key={b.blocker} className="bg-black">
              <Link
                href={`/hiring/${b.slug}`}
                className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-ink focus-visible:bg-ink lg:p-9"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-lime via-teal to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-display text-sm text-chalk/50">0{i + 1}</span>
                <span className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-chalk/90">
                  “{b.blocker}”
                </span>
                <span className="mt-6 flex items-start gap-3 border-t border-chalk/10 pt-5">
                  <span className="mt-0.5 shrink-0 rounded-full bg-lime px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-black">{blockers.fixLabel}</span>
                  <span className="leading-relaxed text-chalk/75 transition-colors group-hover:text-chalk">{b.fix}</span>
                </span>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-medium text-teal">
                  Hiring guide: {b.role}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
