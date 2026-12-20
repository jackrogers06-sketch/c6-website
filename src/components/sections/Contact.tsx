import { employerClose } from "@/content/copy";
import { integrationStatus } from "@/lib/config";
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
        </div>
        <div className="lg:col-span-7">
          <EmployerForm
            status={integrationStatus("employer")}
            copy={{
              submit: employerClose.submit,
              success: employerClose.success,
              successBooking: employerClose.successBooking,
              bookingCta: employerClose.bookingCta,
            }}
          />
        </div>
      </div>
    </section>
  );
}
