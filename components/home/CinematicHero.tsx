"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Baby, Clock, Phone, UsersRound } from "lucide-react";
import { gsap, useGSAP, INTRO_COMPLETE_EVENT, introIsPlaying, prefersReducedMotion } from "@/lib/gsap";
import { TextReveal } from "@/components/motion/TextReveal";
import { HERO_IMAGE } from "@/components/motion/hero-media";
import { HeroBookingBar } from "@/components/home/HeroBookingBar";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/data/site";
import { doctors } from "@/lib/data/doctors";
import { cn } from "@/lib/utils";

/**
 * Home hero built around the photo of three of Skyline's consultants.
 * - Wide screens (xl): the photo runs to the right edge; its clear ivory left third holds the
 *   headline, and the booking bar overlaps the photo's lower edge.
 * - Phones and tablets: headline, then the photo cropped to keep all three doctors with the
 *   booking card lifted over its bottom edge, then the call button and key facts.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null);

  const reveal = useCallback(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-hero-item], [data-text-reveal]"), { opacity: 1, visibility: "visible" });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.set("[data-hero-item='photo']", { opacity: 1 }, 0)
      .fromTo("[data-hero-item='photo']", { clipPath: "inset(0% 0% 0% 18%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
      .fromTo("[data-hero-photo-img]", { scale: 1.08 }, { scale: 1, duration: 1.8 }, 0)
      .fromTo("[data-hero-item='eyebrow']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 }, 0.25)
      .set("[data-hero-item='title']", { opacity: 1 }, 0.3)
      .fromTo("[data-hero-item='title'] [data-word]", { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.05 }, 0.3)
      .fromTo(
        "[data-hero-item='lede'], [data-hero-item='actions'], [data-hero-item='facts']",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
        0.6,
      )
      .fromTo("[data-hero-item='booking']", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1 }, 0.8);
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (!prefersReducedMotion()) {
        gsap.set(el.querySelectorAll("[data-hero-item]"), { opacity: 0 });
        gsap.set(el.querySelectorAll("[data-hero-item='title'] [data-word]"), { yPercent: 110 });
        gsap.set(el.querySelectorAll("[data-text-reveal]"), { visibility: "visible" });
      }
      if (introIsPlaying()) window.addEventListener(INTRO_COMPLETE_EVENT, reveal, { once: true });
      else reveal();
      return () => window.removeEventListener(INTRO_COMPLETE_EVENT, reveal);
    },
    { scope: root },
  );

  const facts = [
    { icon: Clock, label: "Open 24 hours" },
    { icon: Baby, label: "Level 3 NICU", href: "/departments/paediatrics-neonatology" },
    { icon: UsersRound, label: `${doctors.length} specialists`, href: "/doctors" },
  ];

  return (
    <section
      ref={root}
      className="relative isolate flex flex-col overflow-hidden bg-ivory pb-12 pt-[4.5rem] md:pb-16 lg:pt-[7.5rem] xl:block"
      aria-label="Welcome to Skyline Healthcare"
    >
      {/* Photo: in flow under the headline on small screens, pinned to the right edge on wide ones. */}
      <div
        data-hero-item="photo"
        className="relative order-2 aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] xl:absolute xl:right-0 xl:top-[7.5rem] xl:w-[min(86vw,94rem)]"
      >
        <Image
          data-hero-photo-img=""
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="(min-width: 1280px) 86vw, 100vw"
          className={cn("object-cover", HERO_IMAGE.position)}
        />
        {/* Blend the photo's ivory side into the page, and its foot into the booking card. */}
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-ivory to-transparent xl:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ivory to-transparent xl:h-1/5" />
      </div>

      {/* Text. Wide screens: one column over the photo's clear side. Smaller screens: the wrappers
          dissolve (display: contents) so the headline leads, then the photo and booking card,
          then the call button and key facts. */}
      <div className="container-x relative max-xl:contents xl:flex xl:min-h-[min(48.4vw,52.9rem)] xl:items-center xl:pb-24 xl:pt-8">
        <div className="max-xl:contents xl:max-w-[min(calc(39.8vw-4rem),35rem)]">
          <div className="order-1 px-4 pb-6 pt-8 sm:px-6 lg:px-10 xl:p-0">
            <p data-hero-item="eyebrow" className="flex items-center gap-2.5 text-sm font-semibold text-teal-700 md:text-base">
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
              Maternity and children&rsquo;s hospital in Kolathur, Chennai
            </p>
            <div data-hero-item="title" className="mt-4">
              <TextReveal as="h1" trigger="manual" text="Every life deserves the best start." className="hero-heading text-navy-800" />
            </div>
            <p data-hero-item="lede" className="mt-5 max-w-[46ch] text-lg leading-relaxed text-slate">
              {site.headline}. Specialists for mothers, newborns and children, with emergency care day and night.
            </p>
          </div>
          <div className="order-4 mt-8 px-4 sm:px-6 lg:px-10 xl:mt-7 xl:p-0">
            <div data-hero-item="actions" className="flex flex-wrap gap-3">
              <a href={site.phone.main.href} className={buttonVariants({ variant: "primary", size: "lg" })}>
                <Phone aria-hidden />
                Call {site.phone.main.display}
              </a>
              <Link href="/doctors" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Meet our doctors
              </Link>
            </div>
            <ul data-hero-item="facts" className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-navy-800">
              {facts.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  {href ? (
                    <Link href={href} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:text-teal-700 hover:underline">
                      <Icon className="size-4 text-teal-700" aria-hidden />
                      {label}
                    </Link>
                  ) : (
                    <span className="inline-flex min-h-11 items-center gap-2">
                      <Icon className="size-4 text-teal-700" aria-hidden />
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x relative z-10 order-3 -mt-16 sm:-mt-24 xl:-mt-16">
        <div data-hero-item="booking">
          <HeroBookingBar />
        </div>
      </div>
    </section>
  );
}
