import { problems, solutions } from "@/content/copy";
import { RolesIndex } from "../RolesIndex";
import { TrackedLink } from "../TrackedLink";

/** Problem-to-outcome grid, the two ways to work with C6, then the roles index. */
export function Solutions({ home }: { home: string }) {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute -right-40 top-20 h-[520px] w-[520px]" />
      <div className="container-c6 relative py-24 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-lime">{problems.eyebrow}</p>
            <h2 id="solutions-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {problems.headline}
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-chalk/75 lg:col-span-4">{problems.intro}</p>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/10 sm:grid-cols-2">
          {problems.items.map((p, i) => (
            <li key={p.title} className="group flex flex-col bg-ink p-7 transition hover:bg-[#1b2128] sm:p-9">
              <span className="font-display text-sm text-lime">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-chalk/70">{p.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-24">
          <h3 className="eyebrow text-chalk/70">{problems.waysEyebrow}</h3>
          <ul className="mt-8 grid gap-4 lg:grid-cols-[3fr_2fr]">
            {problems.ways.map((w) => (
              <li key={w.name} className={`flex flex-col rounded-3xl p-8 ${w.live ? "card-premium shadow-[0_40px_120px_-50px_rgb(143_249_3/0.45)]" : "border border-dashed border-chalk/20"}`}>
                <div className="flex flex-col-reverse items-start gap-4">
                  <p className="font-display text-3xl font-semibold">{w.name}</p>
                  <span className={`rounded-full px-3 py-1 font-display text-xs font-medium uppercase tracking-[0.14em] ${w.live ? "bg-lime text-black" : "border border-chalk/30 text-chalk/70"}`}>
                    {w.status}
                  </span>
                </div>
                <p className="mt-4 flex-1 leading-relaxed text-chalk/75">{w.body}</p>
                <TrackedLink
                  href={`${home}#contact`}
                  event="employer_cta_click"
                  location={`ways_${w.name.toLowerCase().replace(/\s+/g, "_")}`}
                  className={w.live ? "btn-lime mt-8 self-start" : "mt-8 self-start text-chalk underline underline-offset-4 hover:text-lime"}
                >
                  {w.live ? problems.cta : "Register interest"} {w.live && <span aria-hidden>→</span>}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24">
          <div className="flex flex-col gap-2 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="eyebrow text-chalk/70">{solutions.rolesEyebrow}</h3>
            <p className="max-w-md text-sm text-chalk/60 sm:text-right">{solutions.rolesNote}</p>
          </div>
          {/* Folded behind "See all roles" to keep the homepage short (Jack, 24 Dec 2026). Kept in the HTML. */}
          <details className="group/roles border-y border-chalk/10">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-lg text-chalk/80">{solutions.areas.map((a) => a.title).join(" · ")}</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-chalk/25 px-5 py-2.5 font-display text-sm font-medium text-chalk group-hover/roles:border-lime group-hover/roles:text-lime">
                <span className="group-open/roles:hidden">See all {solutions.areas.reduce((n, a) => n + a.roles.length, 0)} roles</span>
                <span className="hidden group-open/roles:inline">Hide roles</span>
                <span aria-hidden className="transition-transform group-open/roles:rotate-180">↓</span>
              </span>
            </summary>
            <RolesIndex href={`${home}#contact`} field="capability" />
          </details>
          <p className="mt-8 text-chalk/70">
            New to these roles? Read our{" "}<a href="/hire-from-sri-lanka" className="text-lime underline underline-offset-4">guide to hiring from Sri Lanka</a> and our{" "}
            <a href="/hiring" className="text-lime underline underline-offset-4">hiring guides</a>{" "}
            for what each one does and how to hire well.
          </p>
        </div>
      </div>
    </section>
  );
}
