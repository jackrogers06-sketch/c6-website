import { solutions } from "@/content/copy";
import { TrackedLink } from "../TrackedLink";

export function Solutions({ home }: { home: string }) {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="border-b border-chalk/10">
      <div className="container-c6 py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">{solutions.eyebrow}</p>
            <h2 id="solutions-title" className="mt-5 text-4xl font-semibold leading-[1.02] sm:text-5xl">{solutions.headline}</h2>
          </div>
          <p className="text-lg leading-relaxed text-chalk/75 lg:col-span-5 lg:pt-10">{solutions.body}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.areas.map((a, i) => (
            <li key={a.title} className="group flex flex-col rounded-2xl border border-chalk/12 bg-chalk/[0.03] p-6 transition hover:border-lime/60">
              <span aria-hidden className="font-display text-sm text-lime">0{i + 1}</span>
              <h3 className="mt-8 text-2xl font-semibold">{a.title}</h3>
              <ul className="mt-5 space-y-2 text-chalk/75">
                {a.roles.map((r) => <li key={r}>{r}</li>)}
              </ul>
              {a.note && <p className="mt-auto pt-6 text-xs leading-relaxed text-chalk/60">{a.note}</p>}
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="solutions" className="btn-lime">
            {solutions.cta} <span aria-hidden>→</span>
          </TrackedLink>
          <p className="text-sm text-chalk/60">
            {solutions.developing}{" "}
            <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="solutions_developing" className="text-chalk underline underline-offset-4 hover:text-lime">
              {solutions.developingCta}
            </TrackedLink>
          </p>
        </div>
      </div>
    </section>
  );
}
