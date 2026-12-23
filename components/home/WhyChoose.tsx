import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseMedical,
  Building2,
  CalendarCheck,
  HeartHandshake,
  IndianRupee,
  Smile,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { reasonsToChoose, values, valuesIntro, whyChooseIntro } from "@/lib/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

/** One icon per reason, in the order skylinehealthcare.in lists them. */
const REASON_ICONS: Record<(typeof reasonsToChoose)[number], LucideIcon> = {
  "Experienced Medical Professionals": Stethoscope,
  "Comprehensive Healthcare Services": BriefcaseMedical,
  "State-of-the-Art Facilities": Building2,
  "Patient-Centered Care": HeartHandshake,
  "Affordable and Transparent Pricing": IndianRupee,
  "Convenient Appointment Scheduling": CalendarCheck,
  "Compassionate and Friendly Staff": Smile,
};

/**
 * Why choose Skyline, in two parts:
 * 1. the promise and the seven reasons from the live site, set as a board of equal cells (they are not
 *    a sequence, so no numbers), hairlines drawn by the 1px gaps, the eighth cell taking the reader to booking;
 * 2. the three values on a navy panel that overlaps Skyline's own reception, shown whole at 2.37:1
 *    (phones crop its sides to 16:10 so the desk and the SKYLINE lettering stay large enough to read).
 */
export function WhyChoose() {
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="why-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="why-heading" eyebrow="Why choose Skyline" title="Dedicated to your well-being, *every step of the way.*" />
          </div>
          <ScrollReveal className="space-y-4 leading-relaxed text-slate lg:col-span-5 lg:pb-2" y={20}>
            {whyChooseIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </ScrollReveal>
        </div>

        <StaggerAnimation
          as="ul"
          className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:rounded-[2rem]"
          stagger={0.05}
        >
          {reasonsToChoose.map((reason) => {
            const Icon = REASON_ICONS[reason];
            return (
              <li key={reason} className="flex items-center gap-4 bg-white p-5 sm:flex-col sm:items-start sm:gap-8 sm:p-7">
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <span className="font-display text-lg font-semibold leading-snug text-navy-800">{reason}</span>
              </li>
            );
          })}
          <li className="bg-teal-700">
            <Link
              href="/appointment"
              className="group flex h-full items-center justify-between gap-4 p-5 text-white transition-colors hover:bg-teal-800 focus-visible:bg-teal-800 sm:flex-col sm:items-start sm:gap-8 sm:p-7"
            >
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15">
                <ArrowRight className="size-6 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.8} />
              </span>
              <span className="font-display text-lg font-semibold leading-snug max-sm:order-first">Book an appointment</span>
            </Link>
          </li>
        </StaggerAnimation>

        {/* Values: the reception wall, then the navy panel lifted over its lower edge. */}
        <div className="mt-20 md:mt-28">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] sm:aspect-[2400/1013] lg:rounded-[2rem]">
            <Image
              src="/images/hero-frames/reception.webp"
              alt="The front reception at Skyline Healthcare"
              fill
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
          <ScrollReveal
            className="on-dark relative -mt-8 rounded-[1.75rem] bg-navy-800 p-7 text-white shadow-[0_40px_80px_-40px_rgba(7,24,36,0.7)] sm:mx-6 sm:-mt-16 sm:p-10 lg:mx-14 lg:-mt-28 lg:rounded-[2rem] lg:p-14"
            y={32}
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
              <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight lg:col-span-5 lg:text-4xl">
                Our values reflect our passion for care
              </h3>
              <p className="leading-relaxed text-white/75 lg:col-span-7">{valuesIntro}</p>
            </div>
            <ul className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-3 md:gap-10 lg:mt-12 lg:pt-10">
              {values.map((v) => (
                <li key={v.title}>
                  <span aria-hidden className="block h-0.5 w-10 rounded-full bg-champagne" />
                  <h4 className="mt-5 font-display text-2xl font-semibold">{v.title}</h4>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">{v.body}</p>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
