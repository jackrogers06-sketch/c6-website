import Link from "next/link";
import { alumni, footer } from "@/content/copy";
import { getConfig } from "@/lib/config";
import { C6Mark } from "./C6Mark";

export function Footer({ home }: { home: string }) {
  const config = getConfig();
  return (
    <footer className="border-t border-chalk/10 bg-black text-sm text-chalk/75">
      <div className="container-c6 flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <C6Mark size={44} />
          <p className="font-display text-base text-chalk">{footer.line}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li><Link href={`${home}#contact`} className="hover:text-lime">{footer.links.employer}</Link></li>
            <li><Link href="/hiring" className="hover:text-lime">Hiring guides</Link></li>
            <li><Link href="/hire-from-sri-lanka" className="hover:text-lime">Hire from Sri Lanka</Link></li>
            <li><Link href="/talent" className="hover:text-lime">{footer.links.careers}</Link></li>
            <li><Link href="/privacy" className="hover:text-lime">{footer.links.privacy}</Link></li>
            {alumni.credentials.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </nav>
      </div>
      <div className="container-c6 flex flex-wrap items-center gap-4 border-t border-chalk/10 py-6">
        <div className="rounded-xl bg-white px-3 py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/credentials/cpd.svg" alt="The CPD Certification Service" width={120} height={76} loading="lazy" className="h-9 w-auto" />
        </div>
        <p className="max-w-xs text-xs leading-snug text-chalk/70">{alumni.cpdNote}</p>
        {alumni.credentialsNote && <p className="basis-full text-xs leading-snug text-chalk/60">{alumni.credentialsNote}</p>}
      </div>
      {(config.contactEmail || config.legalEntityName) && (
        <div className="container-c6 border-t border-chalk/10 py-6 text-xs text-chalk/60">
          {config.contactEmail && (
            <p>Contact: <a href={`mailto:${config.contactEmail}`} className="underline underline-offset-4 hover:text-lime">{config.contactEmail}</a></p>
          )}
          {config.legalEntityName && <p className="mt-1">{config.legalEntityName}{config.legalEntityDetails ? `. ${config.legalEntityDetails}` : ""}</p>}
        </div>
      )}
    </footer>
  );
}
