import Image from "next/image";
import { reasonsToChoose, values, whyChooseIntro } from "@/lib/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function WhyChoose() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="why-heading">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="why-heading" eyebrow="Why choose Skyline" title="Dedicated to your well-being, *every step of the way.*" />
            <ScrollReveal className="mt-8 space-y-5 text-lg leading-relaxed text-slate" y={20}>
              {whyChooseIntro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </ScrollReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <StaggerAnimation as="ol" className="hairline-list border-y border-line" stagger={0.06}>
              {reasonsToChoose.map((reason, i) => (
                <li key={reason} className="flex items-baseline gap-5 py-4">
                  <span className="font-display text-sm font-semibold text-teal-700">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg font-medium md:text-xl">{reason}</span>
                </li>
              ))}
            </StaggerAnimation>
          </div>
        </div>

        <div className="mt-20 grid gap-5 md:mt-28 lg:grid-cols-12">
          <ImageMaskReveal className="min-h-[20rem] rounded-[2rem] rounded-bl-[6rem] lg:col-span-5" direction="left">
            <div className="absolute inset-0">
              <Image src="/images/hero-frames/reception.webp" alt="Skyline Healthcare front reception" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </ImageMaskReveal>
          <StaggerAnimation className="grid gap-5 md:grid-cols-3 lg:col-span-7" stagger={0.1}>
            {values.map((v, i) => (
              <article key={v.title} className={`flex flex-col rounded-[1.75rem] p-7 ${i === 1 ? "bg-navy-800 text-white" : "bg-white"}`}>
                <p className={`font-display text-sm font-semibold ${i === 1 ? "text-champagne" : "text-teal-700"}`}>Our value · {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-10 font-display text-2xl font-semibold">{v.title}</h3>
                <p className={`mt-3 text-[0.95rem] leading-relaxed ${i === 1 ? "text-white/75" : "text-slate"}`}>{v.body}</p>
              </article>
            ))}
          </StaggerAnimation>
        </div>
      </div>
    </section>
  );
}
