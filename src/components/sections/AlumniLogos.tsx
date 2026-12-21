import { alumni, proof, proofStat } from "@/content/copy";
import { ApprovalTag } from "../ApprovalTag";
import { CountUp } from "../CountUp";
import { LightUp } from "../LightUp";

/**
 * Training-led proof: headline, accreditation, then the logo wall. Two slow
 * marquee rows moving in opposite directions; under reduced motion the wall
 * becomes a static wrap. Names are uniform wordmarks so the wall reads as one system.
 */
export function AlumniLogos({ showStat = false, tagStat = false }: { showStat?: boolean; tagStat?: boolean }) {
  const half = Math.ceil(alumni.companies.length / 2);
  const rows = [alumni.companies.slice(0, half), alumni.companies.slice(half)];
  const tile = (name: string) => (
    <li
      key={name}
      style={{ "--brand": alumni.hoverColours[name] ?? "var(--color-chalk)" } as React.CSSProperties}
      className="flex h-16 shrink-0 items-center justify-center rounded-2xl border border-chalk/10 bg-chalk/[0.03] px-7 font-display text-xl font-semibold tracking-tight whitespace-nowrap text-[var(--brand)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-chalk/[0.06] sm:h-20 sm:text-2xl"
    >
      {name}
    </li>
  );
  return (
    <section aria-labelledby="proof-title" className="relative overflow-hidden border-b border-chalk/10 py-20 lg:py-32">
      <div className="container-c6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-lime">{proof.eyebrow}</p>
          <h2 id="proof-title" className="mt-6 text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            {proof.headline} <span className="text-lime">{proof.headlineAccent}</span>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          {showStat && (
            <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
              <p className="font-display text-[clamp(3.5rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.045em] text-lime"><CountUp to={proofStat.value} /></p>
              <p className="max-w-[16rem] pb-2 font-display text-lg font-medium leading-snug">{proofStat.label}</p>
              {tagStat && <span className="basis-full text-lime"><ApprovalTag label="Figure being verified: hidden on the live site" /></span>}
            </div>
          )}
          <p className="text-lg leading-relaxed text-chalk/75">{proof.body}</p>
          <ul aria-label="Credentials" className="flex flex-wrap gap-2">
            {alumni.credentials.map((c, i) => (
              <li key={c} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-medium ${i === 0 ? "bg-lime text-black" : "border border-lime/40 text-chalk"}`}>
                {i > 0 && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />}
                {c}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5 self-start rounded-2xl bg-white px-5 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/credentials/cpd.svg" alt="The CPD Certification Service" width={120} height={76} loading="lazy" className="h-14 w-auto" />
            <p className="max-w-[15rem] text-sm leading-snug text-ink/80">{alumni.cpdNote}</p>
          </div>
          {alumni.credentialsNote && <p className="text-xs text-chalk/60">{alumni.credentialsNote}</p>}
        </div>
      </div>

      <div className="container-c6 mt-16 flex flex-col gap-1 border-t border-chalk/10 pt-8 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-display text-xl font-semibold sm:text-2xl">{alumni.eyebrow}</h3>
        {alumni.note && <p className="text-sm text-chalk/60">{alumni.note}</p>}
      </div>

      {/* Accessible list (also the reduced-motion view) */}
      <ul className="container-c6 mt-8 hidden flex-wrap gap-3 motion-reduce:flex">
        {alumni.companies.map(tile)}
      </ul>

      <LightUp threshold={0.25}>
      <div aria-hidden className="group/wall mt-8 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:hidden">
        {rows.map((row, i) => (
          <div key={i} className="flex w-max motion-safe:animate-marquee group-hover/wall:[animation-play-state:paused]" style={i ? { animationDirection: "reverse", animationDuration: "70s" } : { animationDuration: "55s" }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 gap-4 pr-4">{row.map(tile)}</ul>
            ))}
          </div>
        ))}
      </div>
      </LightUp>
      <ul className="sr-only motion-reduce:hidden">{alumni.companies.map((n) => <li key={n}>{n}</li>)}</ul>
    </section>
  );
}
