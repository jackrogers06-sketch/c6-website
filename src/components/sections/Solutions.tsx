import { solutions } from "@/content/copy";
import { RolesIndex, RolesMarquee } from "../RolesIndex";
import { TrackedLink } from "../TrackedLink";

const roleCount = solutions.areas.reduce((n, a) => n + a.roles.length, 0);

export function Solutions({ home }: { home: string }) {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute -right-40 top-20 h-[520px] w-[520px]" />
      <div className="container-c6 relative pt-24 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-lime">{solutions.eyebrow}</p>
            <h2 id="solutions-title" className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              {solutions.headline}
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-8 lg:col-span-4">
            <p className="text-lg leading-relaxed text-chalk/75">{solutions.body}</p>
            <dl className="grid grid-cols-2 gap-6 border-t border-chalk/15 pt-6">
              <div>
                <dt className="text-sm text-chalk/60">Capability areas</dt>
                <dd className="mt-1 font-display text-5xl font-semibold text-lime">{solutions.areas.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-chalk/60">Roles</dt>
                <dd className="mt-1 font-display text-5xl font-semibold text-lime">{roleCount}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <RolesMarquee />
      </div>

      <div className="container-c6 relative pb-24 pt-6 lg:pb-36">
        <div className="flex flex-col gap-2 py-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="eyebrow text-chalk/70">{solutions.rolesEyebrow}</h2>
          <p className="max-w-md text-sm text-chalk/60 sm:text-right">{solutions.rolesNote}</p>
        </div>
        <RolesIndex href={`${home}#contact`} field="capability" />

        <div className="mt-16 flex flex-col gap-6 rounded-3xl border border-chalk/12 bg-chalk/[0.03] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold sm:text-3xl">Need something not listed?</p>
            <p className="mt-2 text-chalk/70">
              {solutions.developing}{" "}
              <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="solutions_developing" className="text-chalk underline underline-offset-4 hover:text-lime">
                {solutions.developingCta}
              </TrackedLink>
            </p>
          </div>
          <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="solutions" className="btn-lime shrink-0">
            {solutions.cta} <span aria-hidden>→</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
