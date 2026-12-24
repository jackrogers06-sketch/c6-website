import { employerClose, formTrust } from "@/content/copy";
import { getConfig, integrationStatus } from "@/lib/config";
import { TypeformEmbed } from "../forms/TypeformEmbed";
import { EmployerForm } from "../forms/EmployerForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="glow absolute -left-40 bottom-0 h-[600px] w-[600px]" />
      <div className="container-c6 relative grid gap-12 py-20 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <p className="eyebrow text-lime">{employerClose.eyebrow}</p>
          <h2 id="contact-title" className="mt-5 text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{employerClose.headline}<br /><span className="text-lime">{employerClose.headlineAccent}</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-chalk/75">{employerClose.body}</p>
          <ul aria-label="What you can count on" className="mt-8 space-y-3">
            {formTrust.map((t) => (
              <li key={t} className="flex gap-3 text-chalk/85">
                <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-[11px] font-bold text-black">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
{getConfig().typeform.employer ? (
            <TypeformEmbed formId={getConfig().typeform.employer!} event="employer_enquiry_submitted" title="Hire talent with C6" source="website-contact" withQuiz />
          ) : (
          <EmployerForm
            status={integrationStatus("employer")}
            copy={{
              submit: employerClose.submit,
              success: employerClose.success,
              successBooking: employerClose.successBooking,
              bookingCta: employerClose.bookingCta,
            }}
          />
          )}
        </div>
      </div>
    </section>
  );
}
