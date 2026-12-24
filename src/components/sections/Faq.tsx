import Link from "next/link";
import { faq, faqItems, teasers } from "@/content/copy";
import { getConfig } from "@/lib/config";
import { AskAi } from "../AskAi";

type Item = { q: string; a: string };

export function Faq({ items, moreHref }: { items?: Item[]; moreHref?: string } = {}) {
  const list = items ?? faqItems();
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="container-c6 grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-4">
          <p className="eyebrow text-lime">{faq.eyebrow}</p>
          <h2 id="faq-title" className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{faq.headline}</h2>
        </div>
        <div className="divide-y divide-chalk/10 border-y border-chalk/10 lg:col-span-8">
          {list.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium sm:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-chalk/20 text-lime transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-chalk/75">{f.a}</p>
            </details>
          ))}
          {moreHref && <p className="pt-6"><Link href={moreHref} className="font-display font-medium text-lime underline underline-offset-4">{teasers.faqMore} →</Link></p>}
          <AskAi site={getConfig().siteUrl ?? "https://withc6.com"} />
        </div>
      </div>
    </section>
  );
}
