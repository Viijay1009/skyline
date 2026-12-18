import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data/site";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "./SectionHeading";

/** Map + contact details. The map iframe is lazy-loaded so it never affects initial load. */
export function LocationBlock({ headingLevel = "section" }: { headingLevel?: "section" | "plain" }) {
  return (
    <section className="py-24 md:py-32" aria-labelledby="location-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {headingLevel === "section" ? (
            <SectionHeading id="location-heading" eyebrow="Location & contact" title="Find us in *Kolathur.*" size="md" lede="Easily locate Skyline with convenient access and a patient-friendly environment." />
          ) : (
            <h2 id="location-heading" className="display-md">
              Visit the hospital
            </h2>
          )}
          <ScrollReveal as="address" className="mt-10 space-y-6 not-italic" y={24}>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-teal-700" aria-hidden />
              <div>
                <p className="font-semibold">Skyline Healthcare</p>
                <p className="leading-relaxed text-slate">{site.address.full}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-teal-700" aria-hidden />
              <p className="leading-relaxed text-slate">
                <a href={site.phone.main.href} className="font-semibold text-navy-800 hover:text-teal-700">{site.phone.main.display}</a> · 24/7
                <br />
                <a href={site.phone.teleConsultation.href} className="font-semibold text-navy-800 hover:text-teal-700">{site.phone.teleConsultation.display}</a> · Tele-consultation
              </p>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-teal-700" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all font-semibold hover:text-teal-700">
                {site.email}
              </a>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-teal-700" aria-hidden />
              <p className="font-semibold">{site.hours}</p>
            </div>
            <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "dark" })}>
              Get directions <ArrowUpRight />
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal className="lg:col-span-7" y={40}>
          <div className="relative h-[24rem] overflow-hidden rounded-[2rem] rounded-tr-[6rem] bg-aqua md:h-full md:min-h-[32rem]">
            <iframe
              title="Map showing Skyline Healthcare, Paper Mills Road, Kolathur, Chennai"
              src={site.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
