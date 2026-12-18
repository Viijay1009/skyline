import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { facilities } from "@/lib/data/facilities";
import { departments } from "@/lib/data/departments";
import { stats } from "@/lib/data/site";
import { PageHero } from "@/components/shared/PageHero";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CountUp } from "@/components/motion/CountUp";
import { AppointmentBand } from "@/components/shared/AppointmentBand";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Facilities & Infrastructure",
  description:
    "Tour Skyline Healthcare, Kolathur: a 15-bedded Level 3 Neonatal ICU, labour room, operation theatre, recovery area, inpatient rooms, monitoring area and in-house pharmacy.",
  path: "/facilities",
  image: "/images/hero-frames/nicu.webp",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title={
          <>
            State-of-the-art facilities, <span className="accent-serif text-champagne">designed around families.</span>
          </>
        }
        lede="Every photograph on this page is taken from Skyline Healthcare’s own facility tour — the spaces you will see when you walk through our doors."
        crumbs={[{ name: "Facilities", href: "/facilities" }]}
        image={{ src: "/images/hero-frames/nicu.webp", alt: "Level 3 Neonatal ICU at Skyline Healthcare" }}
      />

      <section className="container-x py-16 md:py-20" aria-label="Hospital capacity">
        <dl className="grid grid-cols-2 gap-8 border-y border-line py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <CountUp value={s.value} suffix={s.suffix} className="block font-display text-5xl font-semibold tracking-tight text-navy-800" />
                <span className="mt-2 block text-sm text-slate">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x space-y-24 md:space-y-32" aria-label="Facility tour">
        {facilities.map((f, i) => {
          const usedBy = departments.filter((d) => d.facilities.includes(f.slug));
          const flip = i % 2 === 1;
          return (
            <article key={f.slug} id={f.slug} className="grid items-center gap-10 lg:grid-cols-12">
              <ImageMaskReveal
                direction={flip ? "right" : "left"}
                parallax={8}
                className={cn(
                  "aspect-[16/10] rounded-[2rem] lg:col-span-7",
                  flip ? "lg:order-2 lg:col-start-6 rounded-tl-[6rem]" : "rounded-br-[6rem]",
                )}
              >
                <div className="absolute inset-0">
                  <Image src={f.image} alt={f.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                </div>
              </ImageMaskReveal>
              <ScrollReveal className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")} y={30}>
                <p className="font-display text-sm font-semibold text-teal-700">{String(i + 1).padStart(2, "0")} / {String(facilities.length).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">{f.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate">{f.description}</p>
                {usedBy.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {usedBy.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/departments/${d.slug}`} className="inline-flex items-center gap-1 rounded-full bg-aqua px-3.5 py-1.5 text-sm font-medium text-teal-900 hover:bg-teal-200">
                          {d.name} <ArrowUpRight className="size-3.5" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </ScrollReveal>
            </article>
          );
        })}
      </section>

      <AppointmentBand title="See our facilities for yourself." body="Visit us in Kolathur — we are open 24 hours. Or send an enquiry and our team will call you." />
    </>
  );
}
