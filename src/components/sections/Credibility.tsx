import { credibility } from "@/content/copy";
import { ApprovalTag } from "../ApprovalTag";

export function Credibility({ showProof, isPreview }: { showProof: boolean; isPreview: boolean }) {
  return (
    <section aria-labelledby="cred-title" className="on-light bg-chalk text-ink">
      <div className="container-c6 grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <h2 id="cred-title" className="text-4xl font-semibold leading-[1.02] sm:text-5xl lg:col-span-6 lg:text-6xl">
          {credibility.headline}
        </h2>
        <p className="text-lg leading-relaxed text-ink/80 lg:col-span-5 lg:col-start-8 lg:pt-3">{credibility.body}</p>

        {showProof && (
          <div className="lg:col-span-12">
            {isPreview && <div className="mb-4"><ApprovalTag /></div>}
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
              {credibility.proof.map((p) => (
                <li key={p.label} className="bg-chalk p-6">
                  <p className="font-display text-lg font-medium leading-snug">{p.label}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-ink/70">Source: {p.source}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
