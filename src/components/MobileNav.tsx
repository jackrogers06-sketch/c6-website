"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";

type NavLink = { label: string; href: string };

export function MobileNav({ links, cta }: { links: NavLink[]; cta: NavLink }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/25"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span aria-hidden className={`absolute h-0.5 w-5 bg-chalk transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
        <span aria-hidden className={`absolute h-0.5 w-5 bg-chalk transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
      </button>
      {/* The header uses backdrop-blur, which makes it the containing block for fixed
          children, so the panel sits under the header with an explicit viewport height. */}
      <div id={id} hidden={!open} className="fixed inset-x-0 top-full z-40 h-svh overflow-y-auto bg-ink">
        <nav aria-label="Mobile" className="container-c6 flex h-full flex-col gap-2 py-8">
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={close} className="border-b border-chalk/10 py-4 font-display text-3xl">
              {l.label}
            </Link>
          ))}
          <Link
            href={cta.href}
            onClick={() => {
              track("employer_cta_click", { cta_location: "mobile_menu" });
              close();
            }}
            className="btn-lime mt-8 w-full text-lg"
          >
            {cta.label}
          </Link>
        </nav>
      </div>
    </div>
  );
}
