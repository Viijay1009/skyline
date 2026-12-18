import { CalendarCheck, PhoneCall, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/data/site";
import { PageHero } from "@/components/shared/PageHero";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export const metadata = pageMetadata({
  title: "Book an Appointment",
  description: `Request an appointment at Skyline Healthcare, Kolathur. Our team will call you to confirm availability. For emergencies call ${site.phone.main.display} (24/7).`,
  path: "/appointment",
});

const steps = [
  { icon: CalendarCheck, title: "Send your enquiry", body: "Tell us the department, preferred doctor and a time that suits you." },
  { icon: PhoneCall, title: "We call you back", body: "Our team checks the doctor’s availability and calls to confirm your appointment." },
  { icon: ShieldCheck, title: "Your details stay private", body: "We use your details only to arrange your care, as described in our privacy policy." },
];

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title={
          <>
            Fast and easy appointments, <span className="accent-serif text-teal-700">care designed for you.</span>
          </>
        }
        lede="Whether it’s a routine check-up or a specialised consultation, we are here to provide timely, compassionate care tailored to your needs."
        crumbs={[{ name: "Book an appointment", href: "/appointment" }]}
      />
      <section className="container-x grid gap-12 lg:grid-cols-12" aria-label="Appointment enquiry">
        <ScrollReveal className="lg:col-span-8" y={30}>
          <AppointmentForm />
        </ScrollReveal>
        <aside className="lg:col-span-4">
          <ScrollReveal className="sticky top-32 space-y-5" y={30}>
            <div className="on-dark rounded-[1.75rem] bg-navy-800 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">Emergency or urgent care?</p>
              <p className="mt-3 leading-relaxed text-white/80">Please don&rsquo;t wait for a call back. We are open 24 hours.</p>
              <a href={site.phone.main.href} className="mt-4 block font-display text-3xl font-semibold">
                {site.phone.main.display}
              </a>
            </div>
            <ol className="space-y-3">
              {steps.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="flex gap-4 rounded-[1.5rem] border border-line bg-white p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-aqua text-teal-700">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display font-semibold">
                      {i + 1}. {title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </ScrollReveal>
        </aside>
      </section>
    </>
  );
}
