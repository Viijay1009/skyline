import { Clock, Phone, Video } from "lucide-react";
import { site } from "@/lib/data/site";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function AppointmentSection() {
  return (
    <section id="appointment" className="relative overflow-hidden bg-aqua py-24 md:py-32" aria-labelledby="appointment-heading">
      <div aria-hidden className="absolute -right-40 -top-20 size-[34rem] rounded-full bg-white/70 blur-3xl" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="appointment-heading"
            eyebrow="Book an appointment"
            title="Fast, easy appointments, *designed for you.*"
            size="md"
            lede="Our streamlined appointment process ensures minimal waiting time and personalised attention from our experienced medical team."
          />
          <ScrollReveal className="mt-10 space-y-4" y={24}>
            <a href={site.phone.main.href} className="flex items-center gap-4 rounded-2xl bg-white p-4 transition hover:shadow-md">
              <span className="grid size-11 place-items-center rounded-full bg-teal-700 text-white">
                <Phone className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-slate">Customer support · 24/7</span>
                <span className="block font-display text-lg font-semibold">{site.phone.main.display}</span>
              </span>
            </a>
            <a href={site.phone.teleConsultation.href} className="flex items-center gap-4 rounded-2xl bg-white p-4 transition hover:shadow-md">
              <span className="grid size-11 place-items-center rounded-full bg-navy-800 text-white">
                <Video className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-slate">Tele-consultation</span>
                <span className="block font-display text-lg font-semibold">{site.phone.teleConsultation.display}</span>
              </span>
            </a>
            <p className="flex items-center gap-2 px-1 text-sm text-slate">
              <Clock className="size-4 text-teal-700" aria-hidden /> {site.hours}
            </p>
          </ScrollReveal>
        </div>
        <ScrollReveal className="lg:col-span-8" y={40}>
          <AppointmentForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
