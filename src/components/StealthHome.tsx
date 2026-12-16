import Link from "next/link";
import { stealth } from "@/content/copy";
import { integrationStatus } from "@/lib/config";
import { C6Mark } from "./C6Mark";
import { InterestChooser } from "./forms/InterestForm";

/** Default public page until commercial launch is approved. */
export function StealthHome() {
  return (
    <main id="main" className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <div className="container-c6 relative flex flex-1 flex-col items-start justify-center py-16">
        <div className="motion-safe:animate-rise">
          <C6Mark size={96} />
        </div>
        <h1 className="mt-12 text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.9] motion-safe:animate-rise">
          Intelligence <span className="text-lime">Multiplied.</span>
        </h1>
        <p className="mt-8 max-w-2xl font-display text-xl leading-snug text-chalk/85 sm:text-2xl">
          {stealth.lines.join(" ")}
        </p>
        <p className="mt-4 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-chalk/60">
          <span aria-hidden className="h-2 w-2 bg-lime motion-safe:animate-pulse" />
          {stealth.status}
        </p>
        <div className="mt-12 w-full">
          <InterestChooser
            labels={{ employer: stealth.employerButton, talent: stealth.talentButton }}
            status={{ employer: integrationStatus("employer"), talent: integrationStatus("talent") }}
          />
        </div>
      </div>
      <footer className="container-c6 relative flex items-center justify-between py-6 text-sm text-chalk/60">
        <span>© {new Date().getFullYear()} C6</span>
        <Link href="/privacy" className="hover:text-lime">Privacy</Link>
      </footer>
    </main>
  );
}
