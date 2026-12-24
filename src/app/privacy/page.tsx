import type { Metadata } from "next";
import Link from "next/link";
import { C6Mark } from "@/components/C6Mark";
import { getConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy notice | C6", alternates: { canonical: "/privacy" } };

/**
 * Jack asked (24 Dec 2026) for the operating entity's name and address to be left
 * out for now. Set LEGAL_ENTITY_NAME and CONTACT_EMAIL to show them.
 */
export default function PrivacyPage() {
  const c = getConfig();

  return (
    <main id="main" className="container-c6 max-w-3xl py-16 sm:py-24">
      <Link href="/" aria-label="C6 home"><C6Mark size={44} /></Link>
      <h1 className="mt-10 text-4xl font-semibold sm:text-5xl">Privacy notice</h1>
      <div className="prose-c6 mt-10 space-y-8 leading-relaxed text-chalk/85 [&_h2]:mt-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-chalk [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <section>
          <h2>Who we are</h2>
          <p>
            This notice explains how C6 uses the personal data you give us through this website.
            {c.legalEntityName && <> C6 is operated by {c.legalEntityName}.</>}
          </p>
          <p>
            If you have questions about this notice or your data,{" "}
            {c.contactEmail
              ? <>email <a href={`mailto:${c.contactEmail}`} className="underline underline-offset-4">{c.contactEmail}</a>.</>
              : <>send us a message through the <Link href="/#contact" className="underline underline-offset-4">enquiry form</Link> and mark it &ldquo;Privacy&rdquo;.</>}
          </p>
        </section>
        <section>
          <h2>What we collect</h2>
          <ul>
            <li><strong>Employer enquiries:</strong> your name, work email, company, where your team is based, the roles you need, how many people, when you&apos;d like them to start and any details you choose to share.</li>
            <li><strong>Talent applications:</strong> your name, email, city and country, the roles that suit you, years of experience, the tools you use, a link to your CV or LinkedIn profile, and whether you&apos;d be happy to be featured on our website.</li>
            <li><strong>AI readiness check:</strong> your answers stay in your browser. If you then go on to the enquiry form, your level, the area to fix first and your next role are added to it, where you can see and remove them, and they are sent only if you submit the form.</li>
            <li><strong>Campaign information:</strong> if you arrive from a campaign link, the campaign parameters (such as utm_source) are stored with your submission.</li>
          </ul>
          <p>We do not ask for passport or ID documents, salary evidence or other sensitive information at this stage.</p>
        </section>
        <section>
          <h2>Why we use it</h2>
          <ul>
            <li><strong>Employer enquiries:</strong> to reply, understand what you need and arrange your assessment. We rely on our legitimate interest in responding to businesses that contact us.</li>
            <li><strong>Talent applications:</strong> to assess your application and consider you for current and future roles. We rely on taking steps at your request before a possible contract, and on our legitimate interest in finding suitable people.</li>
            <li><strong>Featuring you on our website, marketing emails and analytics cookies:</strong> only with your consent, which you can withdraw at any time.</li>
          </ul>
          <p>We don&apos;t use your details for marketing unless you separately agree. If you say you&apos;re happy to be featured on our website, we check your profile and photo with you before anything is published, and you can change your mind at any time.</p>
        </section>
        <section>
          <h2>Who we share it with</h2>
          <p>Our forms are provided by <strong>Typeform</strong> (Typeform S.L., Barcelona, Spain), which collects and stores your answers on our behalf. Typeform may set its own cookies while you use a form. See <a href="https://www.typeform.com/privacy-policy/" target="_blank" rel="noopener">Typeform&apos;s privacy policy</a>.</p>
          <p>Our website is hosted by <strong>Vercel</strong> (Vercel Inc., USA).</p>
          <p>If you apply for a role, we may share relevant details with employers who are considering you. We don&apos;t sell your data.</p>
        </section>
        <section>
          <h2>International transfers</h2>
          <p>C6 works with people in the UK and Sri Lanka, and our providers are based in Spain and the USA, so your data may be handled outside the country you live in. Where the law requires it, we use recognised safeguards for these transfers, such as approved contract terms.</p>
        </section>
        <section>
          <h2>How long we keep it</h2>
          <p>We keep enquiries and applications only for as long as we need them to deal with your request, consider you for suitable roles or meet our legal obligations. You can ask us to delete your details sooner.</p>
        </section>
        <section>
          <h2>Cookies and analytics</h2>
          <p>Essential storage only is used by default. Analytics cookies are only set if you accept them in the cookie banner. Clearing your browser storage resets your choice.</p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p>Depending on where you live, you may have rights to access, correct, delete or object to the use of your data, and to complain to a regulator such as the UK Information Commissioner’s Office. To use any of these rights, contact us as described above.</p>
        </section>
      </div>
      <p className="mt-12 text-sm text-chalk/60">Last updated: 24 December 2026</p>
    </main>
  );
}
