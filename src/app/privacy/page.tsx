import type { Metadata } from "next";
import Link from "next/link";
import { C6Mark } from "@/components/C6Mark";
import { getConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy notice | C6", alternates: { canonical: "/privacy" } };

/**
 * DRAFT privacy notice structure. Must be reviewed and completed by whoever
 * advises C6 on UK GDPR / Sri Lanka PDPA before launch. Unknown facts are shown
 * as visible placeholders rather than invented.
 */
function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-lime/15 px-1 text-lime">[{children}]</mark>;
}

export default function PrivacyPage() {
  const c = getConfig();
  const entity = c.legalEntityName ?? <Todo>Legal entity name and registered details to be confirmed</Todo>;
  const contact = c.contactEmail ? <a href={`mailto:${c.contactEmail}`} className="underline underline-offset-4">{c.contactEmail}</a> : <Todo>Privacy contact email to be confirmed</Todo>;

  return (
    <main id="main" className="container-c6 max-w-3xl py-16 sm:py-24">
      <Link href="/" aria-label="C6 home"><C6Mark size={44} /></Link>
      <h1 className="mt-10 text-4xl font-semibold sm:text-5xl">Privacy notice</h1>
      <p className="mt-4 rounded-xl border border-dashed border-lime/50 p-4 text-sm text-chalk/80">
        Draft for review. This notice must be checked and approved before C6 collects personal data publicly.
      </p>

      <div className="prose-c6 mt-10 space-y-8 leading-relaxed text-chalk/85 [&_h2]:mt-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-chalk [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <section>
          <h2>Who we are</h2>
          <p>C6 is operated by {entity}. If you have questions about this notice or your data, contact {contact}.</p>
        </section>
        <section>
          <h2>What we collect</h2>
          <ul>
            <li><strong>Employer enquiries:</strong> your name, work email, company, company website, the role or capability you need, hiring timeline, number of hires and any details you choose to share.</li>
            <li><strong>Talent applications:</strong> your name, email, city, target role, experience band, LinkedIn or portfolio link and a short motivation.</li>
            <li><strong>Campaign information:</strong> if you arrive from a campaign link, the campaign parameters (such as utm_source) are stored with your submission.</li>
          </ul>
          <p>We do not ask for passport or ID documents, salary evidence or other sensitive information at this stage.</p>
        </section>
        <section>
          <h2>Why we use it</h2>
          <p>To respond to your enquiry or application, assess suitability, and arrange next steps. <Todo>Lawful basis for each purpose to be confirmed</Todo></p>
          <p>We only send marketing emails to employers who tick the separate, optional marketing box. You can unsubscribe at any time.</p>
        </section>
        <section>
          <h2>Who we share it with</h2>
          <p><Todo>CRM, hosting, scheduling and email providers, and any group companies such as Entr Tech, to be listed</Todo></p>
        </section>
        <section>
          <h2>International transfers</h2>
          <p><Todo>Transfers between the UK, Sri Lanka and service providers, and safeguards used, to be confirmed</Todo></p>
        </section>
        <section>
          <h2>How long we keep it</h2>
          <p><Todo>Retention periods for enquiries and applications to be confirmed</Todo></p>
        </section>
        <section>
          <h2>Cookies and analytics</h2>
          <p>Essential storage only is used by default. Analytics cookies are only set if you accept them in the cookie banner. Clearing your browser storage resets your choice.</p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p>Depending on where you live, you may have rights to access, correct, delete or object to the use of your data, and to complain to a regulator such as the UK Information Commissioner’s Office. <Todo>Rights wording and Sri Lanka PDPA position to be confirmed</Todo></p>
        </section>
      </div>
      <p className="mt-12 text-sm text-chalk/60">Last updated: <Todo>date</Todo></p>
    </main>
  );
}
