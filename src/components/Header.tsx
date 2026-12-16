import Link from "next/link";
import { nav } from "@/content/copy";
import { C6Mark } from "./C6Mark";
import { MobileNav } from "./MobileNav";
import { TrackedLink } from "./TrackedLink";

/** `home` is "/" when live, or "/preview" while the commercial site is behind access control. */
export function Header({ home }: { home: string }) {
  const links = nav.links.map((l) => ({ label: l.label, href: l.href.startsWith("#") ? `${home}${l.href}` : l.href }));
  return (
    <header className="sticky top-0 z-40 border-b border-chalk/10 bg-ink/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-c6 flex h-18 items-center justify-between gap-6 py-4">
        <Link href={home} aria-label="C6 home" className="rounded">
          <C6Mark size={40} />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-chalk/80">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <TrackedLink href={`${home}#contact`} event="employer_cta_click" location="header" className="btn-lime hidden px-5 py-2.5 text-sm sm:inline-flex">
            {nav.cta}
          </TrackedLink>
          <MobileNav links={links} cta={{ label: nav.cta, href: `${home}#contact` }} />
        </div>
      </div>
    </header>
  );
}
