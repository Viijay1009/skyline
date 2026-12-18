import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { TextReveal } from "@/components/motion/TextReveal";
import { getDoctor } from "@/lib/data/doctors";
import { buttonVariants } from "@/components/ui/button";

const nicuCare = [
  "Care for Premature Babies",
  "Low Birth Weight Baby Management",
  "Respiratory Support",
  "Neonatal Ventilator Care",
  "Advanced Monitoring",
  "Intravenous Nutrition",
  "Birth Asphyxia Management",
  "Neonatal Sepsis Treatment",
];

/** Dark, cinematic feature on the 15-bedded Level 3 NICU — the hospital's stated pride. */
export function NicuSpotlight() {
  const asvatha = getDoctor("dr-asvatha-v-c");
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-900 py-24 text-white md:py-36" aria-labelledby="nicu-heading">
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[40rem] rounded-full bg-teal-700/30 blur-3xl" />
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ScrollReveal as="p" className="eyebrow mb-5" y={16}>
              Neonatal intensive care
            </ScrollReveal>
            <div id="nicu-heading">
              <TextReveal
                as="h2"
                className="display-lg max-w-[16ch]"
                accentClassName="accent-serif text-champagne"
                text="The most delicate newborns, *in expert hands.*"
              />
            </div>
          </div>
          <ScrollReveal className="lg:col-span-5" y={24}>
            <p className="text-lg leading-relaxed text-white/75">
              Our pride is the 15-bedded Level&nbsp;3 Neonatal ICU, equipped to handle the most delicate and high-risk newborns with round-the-clock expertise.
            </p>
          </ScrollReveal>
        </div>

        <ImageMaskReveal className="mt-14 aspect-[16/10] rounded-[2rem] md:aspect-[21/9] md:rounded-[3rem] md:rounded-bl-[8rem]" parallax={12}>
          <div className="absolute inset-0">
            <Image src="/images/hero-frames/nicu.webp" alt="Level 3 Neonatal ICU at Skyline Healthcare with radiant warmers" fill sizes="100vw" className="object-cover" />
          </div>
        </ImageMaskReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-[7rem] font-semibold leading-none tracking-tighter text-champagne md:text-[9rem]">15</p>
            <p className="mt-2 text-white/70">bedded Level&nbsp;3 NICU · monitored round the clock</p>
          </div>
          <StaggerAnimation as="ul" className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-4" stagger={0.05}>
            {nicuCare.map((item) => (
              <li key={item} className="border-b border-white/10 py-3.5 text-white/85">
                {item}
              </li>
            ))}
          </StaggerAnimation>
          {asvatha && (
            <ScrollReveal className="lg:col-span-4" y={30}>
              <Link href={`/doctors/${asvatha.slug}`} className="group block rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <div className="flex items-center gap-4">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={asvatha.photo} alt={`Portrait of ${asvatha.name}`} fill sizes="80px" className="object-cover" style={{ objectPosition: asvatha.focus }} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-champagne">{asvatha.highlight}</span>
                    <span className="mt-1 block font-display text-lg font-semibold">{asvatha.name}</span>
                    <span className="block text-sm text-white/70">{asvatha.designation}</span>
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/70">{asvatha.qualifications}</p>
              </Link>
              <Link href="/departments/paediatrics-neonatology" className={`${buttonVariants({ variant: "champagne" })} mt-5`}>
                Paediatrics &amp; Neonatology <ArrowRight />
              </Link>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
