import { TrackedLink } from "./TrackedLink";

/** A slim call to action between sections. Every CTA goes to the assessment form. */
export function SectionCta({ home, line, cta, location, tone = "dark" }: { home: string; line: string; cta: string; location: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <div className={light ? "on-light bg-chalk text-ink" : ""}>
      <div className={`container-c6 flex flex-col gap-5 border-t py-10 sm:flex-row sm:items-center sm:justify-between ${light ? "border-ink/10" : "border-chalk/10"}`}>
        <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">{line}</p>
        <TrackedLink href={`${home}#contact`} event="employer_cta_click" location={location} className={`${light ? "btn-ink" : "btn-lime"} shrink-0`}>
          {cta} <span aria-hidden>→</span>
        </TrackedLink>
      </div>
    </div>
  );
}
