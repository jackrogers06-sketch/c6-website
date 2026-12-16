import { employerClose } from "@/content/copy";
import { integrationStatus } from "@/lib/config";
import { EmployerForm } from "../forms/EmployerForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-c6 relative grid gap-12 py-20 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <p className="eyebrow text-lime">{employerClose.eyebrow}</p>
          <h2 id="contact-title" className="mt-5 text-4xl font-semibold leading-[1.02] sm:text-6xl">{employerClose.headline}</h2>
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
