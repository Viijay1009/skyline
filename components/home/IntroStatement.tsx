import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Baby } from "lucide-react";
import { site } from "@/lib/data/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { FacilityFilm } from "@/components/home/FacilityFilm";
import { AtAGlance } from "@/components/home/AtAGlance";
import { buttonVariants } from "@/components/ui/button";

/**
 * AI-enhanced photograph of the real building, made from media-source/hospital-exterior-reference.jpg
 * (see IMAGE_REPLACEMENT_PROMPTS.md, section 0). The generator invented a phone number and a logo
 * tagline on the signs; both were painted out, so check any re-export against the real signage.
 */
const WHO_WE_ARE_IMAGE = {
  src: "/images/site/hospital-front.webp",
  width: 1200,
  height: 1500,
  alt: "The front of the Skyline Healthcare building in Kolathur, Chennai",
};

/**
 * "Who we are", straight after the hero, in three beats:
 * 1. the headline and who Skyline is;
 * 2. the facility film with "Skyline at a glance" joined to its foot, read as one object;
 * 3. the photograph beside the mission and the Level 3 NICU.
 */
export function IntroStatement() {
  return (
    <section className="relative bg-ivory pb-24 pt-12 md:pb-32 md:pt-20" aria-labelledby="film-heading">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <ScrollReveal as="p" className="eyebrow" y={16}>
              Who we are
            </ScrollReveal>
            <div id="film-heading" className="mt-5">
              <TextReveal as="h2" className="display-lg max-w-[15ch] text-navy-800" text="Step inside a hospital *built around families.*" />
            </div>
          </div>
          <ScrollReveal className="lg:col-span-5 lg:pb-2" y={24}>
            <p className="text-lg leading-relaxed text-navy-800 md:text-xl">
              Skyline Healthcare is a 50-bedded maternity and children&rsquo;s hospital in Kolathur, designed to provide comprehensive
              care for women, newborns, and families.
            </p>
            <p className="mt-4 leading-relaxed text-slate">
              Take a one-minute tour, from the front reception to our Level&nbsp;3 Neonatal ICU, labour room and operation theatre.
            </p>
          </ScrollReveal>
        </div>

        {/* Film and figures share one frame: rounded at the top, the band closes it at the bottom. */}
        <div data-film-stage="" className="mt-10 overflow-hidden rounded-[1.75rem] shadow-[0_40px_90px_-50px_rgba(16,47,67,0.6)] md:mt-14 lg:rounded-[2rem]">
          <FacilityFilm className="lg:aspect-[2/1]" />
          <AtAGlance />
        </div>

        <div className="mt-16 grid items-center gap-10 md:mt-24 md:grid-cols-12 lg:gap-16">
          <ImageMaskReveal className="md:col-span-5" direction="up">
            <Image
              src={WHO_WE_ARE_IMAGE.src}
              alt={WHO_WE_ARE_IMAGE.alt}
              width={WHO_WE_ARE_IMAGE.width}
              height={WHO_WE_ARE_IMAGE.height}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="h-auto w-full rounded-[1.75rem] rounded-tl-[5rem] object-cover lg:rounded-[2rem] lg:rounded-tl-[6rem]"
            />
          </ImageMaskReveal>

          <div className="md:col-span-7 lg:pl-4">
            <ScrollReveal y={24}>
              <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-navy-800 md:text-[2rem]">{site.mission}</p>
            </ScrollReveal>

            <ScrollReveal className="mt-10 flex gap-5 border-t border-line pt-8" y={24}>
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-champagne/25 text-navy-800">
                <Baby className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-navy-800">Our pride: the Level 3 Neonatal ICU</h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-slate">
                  Our 15-bedded Level&nbsp;3 Neonatal ICU is equipped to handle the most delicate and high-risk newborns with
                  round-the-clock expertise.
                </p>
                <Link
                  href="/departments/paediatrics-neonatology"
                  className="group mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-teal-700"
                >
                  <span className="border-b border-current pb-0.5">See neonatal care</span>
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" y={16}>
              <Link href="/about" className={buttonVariants({ variant: "primary", size: "lg" })}>
                More about Skyline
                <ArrowRight aria-hidden />
              </Link>
              <Link href="/facilities" className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline-offset-4 hover:underline">
                Explore our facilities
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
