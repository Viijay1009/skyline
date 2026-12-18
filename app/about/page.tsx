import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { roundTheClock, site, stats, values, reasonsToChoose } from "@/lib/data/site";
import { doctors } from "@/lib/data/doctors";
import { departments } from "@/lib/data/departments";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { CountUp } from "@/components/motion/CountUp";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { AppointmentBand } from "@/components/shared/AppointmentBand";
import { buttonVariants } from "@/components/ui/button";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Skyline Healthcare is a 50-bedded maternity and children’s hospital in Kolathur, Chennai, with a 15-bedded Level 3 Neonatal ICU and 24/7 care. Learn about our values and team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Skyline Healthcare"
        title={
          <>
            Committed to your health, <span className="accent-serif text-champagne">every step of the way.</span>
          </>
        }
        lede={site.mission}
        crumbs={[{ name: "About", href: "/about" }]}
        image={{ src: "/images/hero-frames/reception.webp", alt: "Front reception at Skyline Healthcare" }}
      />

      <section className="py-24 md:py-32" aria-labelledby="who-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="who-heading" eyebrow="Who we are" title="Your trusted partner in *health and wellness.*" />
          </div>
          <ScrollReveal className="space-y-8 lg:col-span-5 lg:col-start-8" y={24}>
            <div>
              <h3 className="font-display text-xl font-semibold">Experienced and compassionate team</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate">
                Skyline Healthcare is a 50-bedded maternity and children’s hospital, designed to provide comprehensive care for women, newborns, and families.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">State-of-the-art facilities</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate">
                Our pride is the 15-bedded Level 3 Neonatal ICU, equipped to handle the most delicate and high-risk newborns with round-the-clock expertise.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">Round-the-clock care</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate">{roundTheClock}</p>
            </div>
          </ScrollReveal>
        </div>

        <div className="container-x mt-20 grid gap-5 md:grid-cols-12">
          <ImageMaskReveal className="aspect-[4/3] rounded-[2rem] rounded-tl-[6rem] md:col-span-7" parallax={8}>
            <div className="absolute inset-0">
              <Image src="/images/hero-frames/exterior.webp" alt="Skyline Healthcare building in Kolathur" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            </div>
          </ImageMaskReveal>
          <div className="grid gap-5 md:col-span-5">
            <ImageMaskReveal className="aspect-[16/10] rounded-[2rem]" delay={0.1}>
              <div className="absolute inset-0">
                <Image src="/images/hero-frames/waiting-area.webp" alt="Waiting area at Skyline Healthcare" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
            </ImageMaskReveal>
            <div className="grid grid-cols-2 gap-5 rounded-[2rem] bg-navy-800 p-7 text-white">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label}>
                  <CountUp value={s.value} suffix={s.suffix} className="block font-display text-5xl font-semibold text-champagne" />
                  <p className="mt-2 text-sm text-white/75">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32" aria-labelledby="values-heading">
        <div className="container-x">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title="Our values reflect our *passion for care.*"
            lede="Our core values guide everything we do. We are committed to delivering safe, ethical, and compassionate healthcare while maintaining the highest standards of medical excellence. Every patient is treated with dignity, respect, and personalized attention."
          />
          <StaggerAnimation className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <article key={v.title} className="rounded-[1.75rem] bg-white p-8 md:p-10">
                <p className="font-display text-6xl font-semibold text-aqua [-webkit-text-stroke:1px_var(--color-teal-700)]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 font-display text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{v.body}</p>
              </article>
            ))}
          </StaggerAnimation>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="offer-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="offer-heading"
              eyebrow="What we offer"
              title="Exceptional medical services, *tailored to you.*"
              size="md"
              lede="From preventive care and routine check-ups to advanced diagnostics and specialized treatments, our team is committed to delivering safe, effective, and personalized medical care."
            />
            <ScrollReveal className="mt-8" y={16}>
              <Link href="/departments" className={buttonVariants({ variant: "dark" })}>
                Explore departments <ArrowRight />
              </Link>
            </ScrollReveal>
          </div>
          <StaggerAnimation as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7" stagger={0.05}>
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/departments/${d.slug}`} className="group flex items-center justify-between rounded-2xl border border-line bg-white px-5 py-4 transition hover:border-teal-700">
                  <span className="font-display font-semibold">{d.name}</span>
                  <ArrowRight className="size-4 text-teal-700 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </StaggerAnimation>
        </div>
        <div className="container-x mt-16">
          <ul className="flex flex-wrap gap-2">
            {reasonsToChoose.map((r) => (
              <li key={r} className="rounded-full bg-aqua px-4 py-2 text-sm font-medium text-teal-900">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32" aria-labelledby="team-heading">
        <div className="container-x">
          <SectionHeading id="team-heading" eyebrow="Our medical team" title="The *Skyline* specialists." size="md" />
          <StaggerAnimation className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {doctors.slice(0, 4).map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </StaggerAnimation>
          <div className="mt-12">
            <Link href="/doctors" className={buttonVariants({ variant: "outline" })}>
              View all {doctors.length} doctors <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <AppointmentBand />
    </>
  );
}
