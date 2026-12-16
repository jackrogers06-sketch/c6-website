import { solutions } from "@/content/copy";
import { RoleLink } from "./RoleLink";

const allRoles = solutions.areas.flatMap((a) => a.roles.map((r) => r.name));

/** Huge, slow marquee of every role name. Decorative: the index below is the accessible list. */
export function RolesMarquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {allRoles.map((r, i) => (
        <span key={r} className="flex items-center gap-10">
          <span className={i % 2 ? "text-lime" : "text-transparent [-webkit-text-stroke:1.5px_rgb(245_245_240/0.55)]"}>{r}</span>
          <span className="text-[0.5em] text-lime/70">×</span>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-chalk/10 py-8 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max whitespace-nowrap font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] motion-safe:animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}

/**
 * The full roles index: every capability area and every role, set large.
 * Clicking a role jumps to the form and pre-fills it.
 */
export function RolesIndex({ href, field }: { href: string; field: "capability" | "targetRole" }) {
  return (
    <div className="divide-y divide-chalk/10 border-y border-chalk/10">
      {solutions.areas.map((area, i) => (
        <section key={area.title} aria-labelledby={`area-${i}`} className="grid gap-8 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="flex items-center gap-4 font-display text-sm text-chalk/60">
              <span className="text-lime">0{i + 1}</span>
              <span aria-hidden className="h-px w-12 bg-chalk/25" />
              <span>{area.roles.length} roles</span>
            </div>
            <h3 id={`area-${i}`} className="mt-6 text-[clamp(2.75rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {area.title}
            </h3>
            <p className="mt-5 max-w-sm text-lg text-chalk/70">{area.summary}</p>
            {area.note && <p className="mt-4 max-w-sm text-sm text-chalk/60">{area.note}</p>}
          </div>
          <ul className="lg:col-span-7">
            {area.roles.map((r) => (
              <li key={r.name} className="border-t border-chalk/10 first:border-t-0 lg:first:border-t">
                <RoleLink
                  href={href}
                  role={r.name}
                  field={field}
                  className="group relative flex items-center justify-between gap-6 py-6 transition-colors sm:py-7"
                >
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-4 -right-4 rounded-2xl bg-lime/0 transition group-hover:bg-lime/[0.06]" />
                  <span className="relative">
                    <span className="block font-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] transition group-hover:text-lime">
                      {r.name}
                    </span>
                    <span className="mt-1.5 block text-base text-chalk/65">{r.line}</span>
                  </span>
                  <span
                    aria-hidden
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-chalk/20 text-xl transition group-hover:border-lime group-hover:bg-lime group-hover:text-black"
                  >
                    ↗
                  </span>
                </RoleLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
