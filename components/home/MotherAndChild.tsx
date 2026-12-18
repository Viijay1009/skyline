"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getDoctor } from "@/lib/data/doctors";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const journey = [
  {
    stage: "Before pregnancy",
    short: "Planning",
    items: ["Preconception Counseling", "Fertility Evaluation", "PCOS Management"],
    photo: { src: "/images/hero-frames/waiting-area.webp", alt: "Waiting area at Skyline Healthcare" },
  },
  {
    stage: "Pregnancy",
    short: "Pregnancy",
    items: ["Antenatal (Prenatal) Check-ups", "High-Risk Pregnancy Management", "Fetal Growth & Well-being Assessment"],
    photo: { src: "/images/hero-frames/monitoring-area.webp", alt: "Monitoring equipment at Skyline Healthcare" },
  },
  {
    stage: "Birth",
    short: "Birth",
    items: ["Normal Vaginal Delivery", "Painless Labour (Epidural Delivery)", "Caesarean Section (C-Section)"],
    photo: { src: "/images/hero-frames/labour-room.webp", alt: "Labour room at Skyline Healthcare" },
  },
  {
    stage: "After birth",
    short: "After birth",
    items: ["Breastfeeding Support & Counseling", "Postpartum Health Check-ups", "Regular Well-Baby Clinics"],
    photo: { src: "/images/hero-frames/inpatient-room.webp", alt: "Inpatient room at Skyline Healthcare" },
  },
];

/**
 * Mother & child care as a journey of four stages. A rail of numbered stops (an ARIA tab list)
 * switches the room photograph and the services for that stage; the rail fills up to the chosen
 * stop. Every panel stays in the page for search engines and screen readers.
 */
export function MotherAndChild() {
  const niveditha = getDoctor("dr-niveditha-amilthan");
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = journey.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="relative py-24 md:py-32" aria-labelledby="mother-child-heading">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="mother-child-heading" eyebrow="Mother & child care" title="Every stage of motherhood, *held with care.*" />
          </div>
          <ScrollReveal className="lg:col-span-5 lg:pb-2" y={24}>
            <p className="lede">
              Complete maternity care that protects the health and well-being of both mother and child — from planning a pregnancy to
              the first well-baby visits.
            </p>
          </ScrollReveal>
        </div>

        {/* The journey rail. */}
        <div className="relative mt-12 md:mt-16">
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-5 h-0.5 rounded-full bg-line md:top-6">
            <div
              className="h-full origin-left rounded-full bg-teal-700 transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleX(${active / (journey.length - 1)})` }}
            />
          </div>
          <div role="tablist" aria-label="Stages of maternity care" className="relative grid grid-cols-4">
            {journey.map((step, i) => {
              const selected = i === active;
              const passed = i < active;
              return (
                <button
                  key={step.stage}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`mc-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`mc-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKeyDown}
                  className="group flex flex-col items-center gap-3 rounded-2xl px-1 pb-2 text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/20"
                >
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-full border-2 font-display text-sm font-bold transition-colors duration-300 md:size-12 md:text-base",
                      selected
                        ? "border-teal-700 bg-teal-700 text-white shadow-[0_0_0_6px_rgb(8_127_131/0.14)]"
                        : passed
                          ? "border-teal-700 bg-ivory text-teal-700"
                          : "border-line bg-ivory text-slate group-hover:border-teal-700/50 group-hover:text-navy-800",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[0.8rem] font-semibold leading-tight transition-colors sm:text-base md:text-lg",
                      selected ? "text-navy-800" : "text-slate group-hover:text-navy-800",
                    )}
                  >
                    <span className="sm:hidden">{step.short}</span>
                    <span className="hidden sm:inline">{step.stage}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Room photographs, crossfading with the chosen stage. */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-teal-50 lg:col-span-7 lg:aspect-auto lg:min-h-[30rem] lg:rounded-[2rem] lg:rounded-tr-[6rem]">
            {journey.map((step, i) => (
              <Image
                key={step.photo.src}
                src={step.photo.src}
                alt={i === active ? step.photo.alt : ""}
                aria-hidden={i !== active || undefined}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={cn(
                  "object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
                  i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                )}
              />
            ))}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/55 to-transparent" />
            <p aria-hidden className="absolute bottom-5 left-5 font-display text-sm font-semibold text-white sm:bottom-6 sm:left-7">
              Stage {active + 1} of {journey.length}
            </p>
          </div>

          <div className="flex flex-col lg:col-span-5">
            {journey.map((step, i) => (
              <div
                key={step.stage}
                role="tabpanel"
                id={`mc-panel-${i}`}
                aria-labelledby={`mc-tab-${i}`}
                hidden={i !== active}
                className="animate-stage-in motion-reduce:animate-none"
              >
                <h3 className="font-display text-2xl font-semibold tracking-tight text-navy-800 md:text-3xl">{step.stage}</h3>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-center gap-4 py-4 text-[1.05rem] text-navy-800">
                      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700">
                        <Check className="size-4" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {niveditha && (
              <Link
                href={`/doctors/${niveditha.slug}`}
                className="group mt-8 flex items-center gap-4 rounded-3xl bg-white p-3 pr-5 shadow-[0_24px_50px_-30px_rgba(16,47,67,0.45)] transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(16,47,67,0.55)]"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={niveditha.photo} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: niveditha.focus }} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-semibold text-navy-800 group-hover:text-teal-700">{niveditha.name}</span>
                  <span className="block text-sm leading-snug text-slate">{niveditha.designation}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-teal-700 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            )}

            <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <Link href="/departments/obstetrics-gynaecology" className={buttonVariants({ variant: "dark" })}>
                Obstetrics &amp; Gynaecology <ArrowRight />
              </Link>
              <Link href="/departments/paediatrics-neonatology" className={buttonVariants({ variant: "outline" })}>
                Paediatrics &amp; Neonatology
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
