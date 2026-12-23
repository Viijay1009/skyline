"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getDoctor } from "@/lib/data/doctors";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Stage = {
  stage: string;
  lead?: string;
  items: string[];
  photo: { src: string; room: string };
  /** A specialist and department to close the stage with. */
  specialist?: { doctor: string; department: { href: string; name: string } };
};

/**
 * Stages, names and services exactly as skylinehealthcare.in lists them on its Obstetrics & Gynaecology
 * page ("Our Obstetrics Services", "Labour & Delivery", "Postnatal Care") and its Paediatrics &
 * Neonatology page ("Newborn Care"). Photos are Skyline's own rooms, from the facility film.
 */
const journey: Stage[] = [
  {
    stage: "Pregnancy",
    items: [
      "Preconception Counseling",
      "Antenatal (Prenatal) Check-ups",
      "Routine Pregnancy Monitoring",
      "High-Risk Pregnancy Management",
      "Fetal Growth & Well-being Assessment",
      "Pregnancy Nutrition & Lifestyle Guidance",
      "Vaccinations During Pregnancy",
    ],
    photo: { src: "/images/hero-frames/monitoring-area.webp", room: "Monitoring area" },
  },
  {
    stage: "Labour & delivery",
    items: [
      "Normal Vaginal Delivery",
      "Painless Labour (Epidural Delivery)",
      "Assisted Vaginal Delivery",
      "Caesarean Section (C-Section)",
      "Emergency Obstetric Care",
      "Continuous Fetal Monitoring",
      "Immediate Newborn Care",
    ],
    photo: { src: "/images/hero-frames/labour-room.webp", room: "Labour room" },
  },
  {
    stage: "Postnatal care",
    items: [
      "Mother’s Recovery Monitoring",
      "Breastfeeding Support & Counseling",
      "Postpartum Health Check-ups",
      "Family Planning Advice",
      "Emotional and Mental Wellness Support",
    ],
    photo: { src: "/images/hero-frames/inpatient-room.webp", room: "Inpatient room" },
    specialist: { doctor: "dr-niveditha-amilthan", department: { href: "/departments/obstetrics-gynaecology", name: "Obstetrics & Gynaecology" } },
  },
  {
    stage: "Newborn care",
    lead: "Our Neonatology team provides specialized care for newborn babies, including premature and critically ill infants, ensuring round-the-clock monitoring and expert medical support.",
    items: [
      "Routine Newborn Examination",
      "Newborn Screening",
      "Breastfeeding Support",
      "Jaundice Evaluation and Treatment",
      "Neonatal Infection Management",
      "Newborn Nutrition Guidance",
    ],
    photo: { src: "/images/hero-frames/nicu.webp", room: "Neonatal ICU" },
    specialist: { doctor: "dr-asvatha-v-c", department: { href: "/departments/paediatrics-neonatology", name: "Paediatrics & Neonatology" } },
  },
];

function Specialist({ doctor: slug, department }: NonNullable<Stage["specialist"]>) {
  const doctor = getDoctor(slug);
  if (!doctor) return null;
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
      <Link href={`/doctors/${doctor.slug}`} className="group flex min-w-0 items-center gap-4">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-4 ring-white">
          <Image src={doctor.photo} alt="" fill sizes="56px" className="object-cover" style={{ objectPosition: doctor.focus }} />
        </span>
        <span className="min-w-0">
          <span className="block font-display font-semibold text-navy-800 underline-offset-4 group-hover:text-teal-700 group-hover:underline">
            {doctor.name}
          </span>
          <span className="block text-sm leading-snug text-slate">{doctor.designation}</span>
        </span>
      </Link>
      <Link href={department.href} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0")}>
        {department.name} <ArrowRight />
      </Link>
    </div>
  );
}

/**
 * Mother & child care as one path down the page: a line runs through the four stages and fills as the
 * reader scrolls, lighting each numbered stop as it reaches it. Every stage is open, with its room photo
 * shown whole at the film's own 2.37:1 (no cropping) beside the full list of services.
 * Reduced motion shows the finished line.
 */
export function MotherAndChild() {
  const path = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const root = path.current;
      if (!root) return;
      const fill = root.querySelector("[data-line-fill]");
      const stops = gsap.utils.toArray<HTMLElement>("[data-stop]", root);
      if (prefersReducedMotion()) {
        gsap.set(fill, { scaleY: 1 });
        stops.forEach((s) => s.classList.add("is-lit"));
        return;
      }
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 65%", end: "bottom 65%", scrub: 0.4 } },
      );
      // A stop stays lit once the line reaches it, and goes out only when the reader scrolls back above it.
      stops.forEach((stop) =>
        ScrollTrigger.create({
          trigger: stop,
          start: "top 65%",
          onEnter: () => stop.classList.add("is-lit"),
          onLeaveBack: () => stop.classList.remove("is-lit"),
        }),
      );
    },
    { scope: path },
  );

  return (
    <section className="relative bg-ivory py-24 md:py-32" aria-labelledby="mother-child-heading">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="mother-child-heading" eyebrow="Mother & child care" title="Every stage of motherhood, *held with care.*" />
          </div>
          <ScrollReveal className="lg:col-span-5 lg:pb-2" y={24}>
            <p className="lede">
              Our obstetricians provide complete maternity care, ensuring the health and well-being of both mother and child throughout
              pregnancy.
            </p>
          </ScrollReveal>
        </div>

        <ol ref={path} className="relative mt-16 md:mt-24">
          {/* The line: left on phones, down the middle from desktop. */}
          <span aria-hidden className="absolute bottom-6 left-5 top-6 w-0.5 -translate-x-1/2 rounded-full bg-line lg:left-1/2">
            <span data-line-fill="" className="absolute inset-0 origin-top rounded-full bg-teal-700" />
          </span>

          {journey.map((step, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={step.stage} className="relative pb-16 pl-14 last:pb-0 md:pb-24 lg:pl-0">
                {/* The stop on the line. */}
                <span
                  aria-hidden
                  data-stop=""
                  className="absolute left-5 top-0 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border-2 border-line bg-ivory font-display text-sm font-bold text-slate transition-[background-color,border-color,color,box-shadow] duration-500 lg:left-1/2 lg:size-12 lg:text-base [&.is-lit]:border-teal-700 [&.is-lit]:bg-teal-700 [&.is-lit]:text-white [&.is-lit]:shadow-[0_0_0_8px_rgb(8_127_131/0.12)]"
                >
                  {i + 1}
                </span>

                <div className="grid gap-6 lg:grid-cols-2 lg:gap-28">
                  <figure className={cn("lg:sticky lg:top-32 lg:self-start lg:pt-1", flip && "lg:order-2")}>
                    <div className="relative aspect-[2400/1013] overflow-hidden rounded-3xl bg-teal-50 shadow-[0_30px_60px_-40px_rgba(16,47,67,0.55)]">
                      <Image
                        src={step.photo.src}
                        alt={`${step.photo.room} at Skyline Healthcare`}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm text-slate">{step.photo.room}, Skyline Healthcare</figcaption>
                  </figure>

                  <div className={cn(flip && "lg:order-1")}>
                    <p className="text-sm font-semibold text-teal-700">
                      Stage {i + 1} of {journey.length}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-800 md:text-4xl">{step.stage}</h3>
                    {step.lead && <p className="mt-4 max-w-[52ch] leading-relaxed text-navy-800">{step.lead}</p>}
                    <ul className="mt-6 border-t border-line">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 border-b border-line py-3.5 leading-snug text-navy-800">
                          <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-champagne" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {step.specialist && <Specialist {...step.specialist} />}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
