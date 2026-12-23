"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { buttonVariants } from "@/components/ui/button";

/**
 * The award as Skyline's own posts describe it ("honoured with the Healthcare Excellence Award at the
 * News 7 Tamil"), with the category exactly as the stage screen shows it. Photos and film are Skyline's
 * own, from media-source/; the people in them are not named because the posts do not name them.
 */
const AWARD = [
  { term: "Award", detail: "Healthcare Excellence Award" },
  { term: "Category", detail: "Best Women & Child Hospital" },
  { term: "Presented by", detail: "News 7 Tamil" },
  { term: "Year", detail: "2026" },
];

const STAGE = {
  src: "/images/awards/award-stage.webp",
  alt: "Skyline Healthcare receiving the Best Women & Child Hospital award on stage, with the Skyline logo on the screen behind",
};

const FILM = "/videos/award-film.mp4";

/**
 * Awards, on navy so the gold of the trophy carries: the citation set like a plaque beside the stage
 * photograph, which becomes the award film when the visitor asks for it (never autoplays, loads nothing
 * until then). Two photographs from the evening sit beneath.
 */
export function Awards() {
  const [film, setFilm] = useState(false);

  return (
    <section
      className="on-dark relative overflow-hidden bg-navy-950 py-24 text-white md:py-32"
      aria-labelledby="awards-heading"
    >
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <ScrollReveal className="lg:col-span-5" y={24}>
          <p className="eyebrow">Awards &amp; recognition</p>
          <h2 id="awards-heading" className="display-lg mt-5 max-w-[14ch]">
            Best Women &amp; Child{" "}
            <span className="accent-serif text-champagne">Hospital.</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/75">
            A proud moment for everyone at Skyline: we were honoured with the
            Healthcare Excellence Award by News 7 Tamil in 2026.
          </p>

          <dl className="mt-10 border-t border-white/15">
            {AWARD.map((row) => (
              <div
                key={row.term}
                className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-white/15 py-4"
              >
                <dt className="text-sm text-white/60">{row.term}</dt>
                <dd className="font-display font-semibold">{row.detail}</dd>
              </div>
            ))}
          </dl>

          {!film && (
            <button
              type="button"
              onClick={() => setFilm(true)}
              className={buttonVariants({
                variant: "champagne",
                size: "lg",
                className: "mt-10",
              })}
            >
              <Play aria-hidden /> Watch the award film
            </button>
          )}
        </ScrollReveal>

        <div className="lg:col-span-7">
          <div className="relative aspect-[1440/754] overflow-hidden rounded-[1.75rem] bg-navy-900 lg:rounded-[2rem]">
            {film ? (
              <video
                className="absolute inset-0 h-full w-full bg-black object-contain"
                src={FILM}
                poster={STAGE.src}
                controls
                autoPlay
                playsInline
                aria-label="Skyline Healthcare at the News 7 Tamil healthcare awards, 2026"
              />
            ) : (
              <>
                <Image
                  src={STAGE.src}
                  alt={STAGE.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setFilm(true)}
                  className="group absolute inset-0 flex items-end p-4 focus-visible:outline-none sm:p-6"
                  aria-label="Play the award film"
                >
                  {/* Kept in the corner so it never covers the people on stage. */}
                  <span className="inline-flex items-center gap-3 rounded-full bg-navy-950/70 py-2 pl-2 pr-5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 group-hover:bg-navy-950/90 group-focus-visible:ring-4 group-focus-visible:ring-white">
                    <span className="grid size-10 place-items-center rounded-full bg-champagne text-navy-900">
                      <Play className="size-4 translate-x-px" fill="currentColor" aria-hidden />
                    </span>
                    Award film
                  </span>
                </button>
              </>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 lg:mt-5 lg:gap-5">
            <ImageMaskReveal className="aspect-[4/3] rounded-[1.25rem] lg:rounded-[1.5rem]">
              <div className="absolute inset-0">
                <Image
                  src="/images/awards/award-team.webp"
                  alt="The Skyline Healthcare team with the award at the News 7 Tamil event"
                  fill
                  sizes="(min-width: 1024px) 29vw, 50vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
            </ImageMaskReveal>
            <ImageMaskReveal
              className="aspect-[4/3] rounded-[1.25rem] lg:rounded-[1.5rem]"
              delay={0.08}
            >
              <div className="absolute inset-0">
                <Image
                  src="/images/awards/award-duo.webp"
                  alt="Two members of Skyline Healthcare holding the award in front of the News 7 Tamil backdrop"
                  fill
                  sizes="(min-width: 1024px) 29vw, 50vw"
                  className="object-cover object-[55%_35%]"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
