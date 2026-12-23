"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TextReveal } from "@/components/motion/TextReveal";

/** Stills from Skyline's 2026 facility film (media-source/), cropped above its burned-in captions. */
const g = (name: string) => `/images/gallery/${name}.webp`;
const frames = [
  {
    src: g("exterior"),
    caption: "Skyline Healthcare, Kolathur",
    alt: "The Skyline Healthcare building with its signboard in Kolathur",
  },
  {
    src: g("reception"),
    caption: "Front reception",
    alt: "Front reception desk with the gold Skyline lettering on the wall",
  },
  {
    src: g("ultrasound"),
    caption: "Ultrasound",
    alt: "A gloved hand at the controls of an ultrasound machine",
  },
  {
    src: g("observation-bed"),
    caption: "Diagnostics room",
    alt: "A patient bed beside an ultrasound machine and monitor",
  },
  {
    src: g("operation-theatre"),
    caption: "Operation theatre",
    alt: "Operation theatre with surgical lights over the operating table",
  },
  {
    src: g("neonatal-icu"),
    caption: "Level 3 Neonatal ICU",
    alt: "Radiant warmer and monitoring equipment in the neonatal ICU",
  },
  {
    src: g("team"),
    caption: "The Skyline team",
    alt: "Skyline Healthcare nurses and staff giving a thumbs-up in the reception",
  },
];

/**
 * Hospital photography gallery. On large screens the strip is pinned and scrubbed
 * horizontally with the page scroll; elsewhere it is a native swipeable rail.
 */
export function GalleryFilmstrip() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current;
        const host = section.current;
        if (!el || !host) return;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: host,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        el.querySelectorAll<HTMLElement>("[data-film-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
        return () => ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      className="relative overflow-hidden bg-ivory py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0"
      aria-labelledby="gallery-heading"
    >
      <div className="container-x mb-10 flex items-end justify-between gap-6 lg:mb-12">
        <div>
          <p className="eyebrow mb-4">Inside Skyline</p>
          <div id="gallery-heading">
            <TextReveal
              as="h2"
              className="display-md max-w-[18ch]"
              text="A walk through *our hospital.*"
            />
          </div>
        </div>
        <p className="hidden max-w-xs text-sm leading-relaxed text-slate md:block">
          Stills from Skyline Healthcare&rsquo;s facility tour. Scroll to move
          through the building.
        </p>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Facility photographs"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:snap-none lg:gap-6 lg:overflow-visible lg:px-10 lg:pb-0"
      >
        {frames.map((f, i) => (
          <li
            key={f.src}
            className="w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[44vw]"
          >
            <figure>
              <div
                className={`relative aspect-[2/1] overflow-hidden ${i % 2 ? "rounded-[1.75rem] rounded-tr-[5rem]" : "rounded-[1.75rem] rounded-bl-[5rem]"}`}
              >
                <div
                  data-film-img=""
                  className="absolute -inset-x-[10%] inset-y-0"
                >
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 82vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-4 flex items-baseline gap-3 text-sm">
                <span className="font-display font-semibold text-teal-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-navy-800">{f.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
