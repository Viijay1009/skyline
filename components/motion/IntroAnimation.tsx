"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, INTRO_COMPLETE_EVENT, introIsPlaying } from "@/lib/gsap";
import { SkylineLogoReveal, logoRevealTimeline } from "./SkylineLogoReveal";
import { INTRO_STORAGE_KEY } from "./intro-script";
import { HERO_IMAGE } from "./hero-media";

/**
 * Cinematic opening, shown once per browser session on the home page:
 * logo reveal → a window onto the hero photo of Skyline's doctors opens → expands full-screen →
 * fades to the real hero underneath, which shows the same photo.
 *
 * The overlay markup is server-rendered but only displayed when the boot script set
 * `data-intro="play"`, so it is never shown without JavaScript and never blocks content.
 */
export function IntroAnimation() {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const handedOver = useRef(false);
  const [done, setDone] = useState(false);

  const handOver = useCallback(() => {
    if (handedOver.current) return;
    handedOver.current = true;
    // Dispatch outside GSAP's callback context: otherwise the hero's tweens would be recorded
    // in this component's context and reverted when the overlay unmounts.
    setTimeout(() => window.dispatchEvent(new Event(INTRO_COMPLETE_EVENT)), 0);
  }, []);

  const finish = useCallback(() => {
    document.documentElement.removeAttribute("data-intro");
    handOver();
    setDone(true);
  }, [handOver]);

  const skip = useCallback(() => {
    const tl = timeline.current;
    if (!tl) return finish();
    // Jump to the hand-over and fade quickly rather than cutting hard.
    tl.pause();
    gsap.to(root.current, {
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.out",
      onStart: handOver,
      onComplete: finish,
    });
  }, [finish, handOver]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !introIsPlaying()) return;
      el.classList.add("is-live");
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Storage can be unavailable (private mode); the intro simply plays again next time.
      }

      const windowEl = el.querySelector<HTMLElement>("[data-intro-window]");
      const windowImg = el.querySelector<HTMLElement>("[data-intro-window-img]");
      const logo = el.querySelector<HTMLElement>("[data-intro-logo]");
      const rings = el.querySelectorAll<SVGCircleElement>("[data-intro-ring]");
      const curve = el.querySelector<SVGPathElement>("[data-intro-curve]");
      const caption = el.querySelectorAll<HTMLElement>("[data-intro-caption]");
      const shade = el.querySelector<HTMLElement>("[data-intro-shade]");

      const tl = gsap.timeline({ onComplete: finish });
      timeline.current = tl;

      tl.fromTo(rings, { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 2.2, stagger: 0.12, ease: "expo.out" }, 0);
      if (curve) {
        const length = curve.getTotalLength();
        tl.fromTo(curve, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" }, 0.1);
      }
      if (logo) tl.add(logoRevealTimeline(gsap, logo), 0.15);
      tl.fromTo(caption, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.3);

      // Hand-over: the logo lifts away, then a window onto the hero photo opens and expands.
      tl.to([logo, caption], { autoAlpha: 0, y: -24, scale: 0.97, duration: 0.5, ease: "power3.in" }, 2.2);
      tl.to(rings, { autoAlpha: 0, scale: 1.25, duration: 0.9, ease: "power2.in" }, 2.2);
      tl.fromTo(
        windowEl,
        { clipPath: "inset(50% 50% 50% 50% round 28px)", autoAlpha: 1 },
        { clipPath: "inset(31% 28% 31% 28% round 28px)", duration: 0.6, ease: "expo.out" },
        2.62,
      );
      tl.to(windowEl, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.1, ease: "power4.inOut" }, 3.05);
      tl.fromTo(windowImg, { scale: 1.35 }, { scale: 1, duration: 1.7, ease: "power3.inOut" }, 2.62);
      tl.fromTo(shade, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9 }, 3.3);
      tl.call(handOver, [], 3.95);
      tl.to(el, { autoAlpha: 0, duration: 0.55, ease: "power1.out" }, 4.05);
    },
    { scope: root },
  );

  // Keyboard, wheel and touch all interrupt the intro.
  useEffect(() => {
    if (done || !introIsPlaying()) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key === "Shift") return;
      skip();
    };
    const onScroll = () => skip();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onScroll, { passive: true, once: true });
    window.addEventListener("touchmove", onScroll, { passive: true, once: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
    };
  }, [done, skip]);

  if (done) return null;

  return (
    <div
      ref={root}
      className="intro-overlay fixed inset-0 z-[100] overflow-hidden bg-ivory"
      role="region"
      aria-label="Skyline Healthcare introduction"
    >
      {/* Soft atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#ffffff_0%,#eef8f7_45%,#dff1ee_100%)]" />
      <div className="grain absolute inset-0 opacity-70" />
      <svg className="absolute left-1/2 top-1/2 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2 text-teal-700" viewBox="0 0 1000 1000" aria-hidden>
        {[180, 260, 350, 450].map((r, i) => (
          <circle key={r} data-intro-ring="" cx="500" cy="500" r={r} fill="none" stroke="currentColor" strokeOpacity={0.14 - i * 0.025} strokeWidth="0.8" />
        ))}
      </svg>
      <svg className="absolute -right-[8vw] top-[6vh] h-[90vh] text-champagne" viewBox="0 0 400 600" fill="none" aria-hidden>
        <path data-intro-curve="" d="M330 40C250 0 90 20 80 140c-10 120 240 130 240 260 0 120-160 170-260 150" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      {/* Window onto the hero photo */}
      <div data-intro-window="" className="invisible absolute inset-0" style={{ clipPath: "inset(50% 50% 50% 50% round 28px)" }}>
        <div data-intro-window-img="" className="absolute inset-0">
          <Image src={HERO_IMAGE.src} alt="" fill sizes="100vw" className={`object-cover ${HERO_IMAGE.position}`} />
        </div>
        <div data-intro-shade="" className="invisible absolute inset-0" />
      </div>

      {/* Logo */}
      <div data-intro-logo="" className="intro-logo absolute inset-0 flex flex-col items-center justify-center px-6">
        <SkylineLogoReveal priority className="w-full max-w-[44rem]" />
        <p data-intro-caption="" className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-navy-700/70">
          Maternity &amp; Children&rsquo;s Hospital
        </p>
        <p data-intro-caption="" className="mt-2 text-[0.7rem] uppercase tracking-[0.32em] text-slate">
          Kolathur · Chennai
        </p>
      </div>

      <button
        type="button"
        onClick={skip}
        className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-2 rounded-full border border-navy-800/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-navy-800 backdrop-blur-md transition hover:bg-white sm:bottom-8 sm:right-8"
      >
        Skip intro
        <span aria-hidden className="text-xs text-slate">Esc</span>
      </button>
    </div>
  );
}
