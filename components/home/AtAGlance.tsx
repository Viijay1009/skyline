"use client";

import { useRef } from "react";
import { stats } from "@/lib/data/site";
import { CountUp } from "@/components/motion/CountUp";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Kind = "beds" | "cots" | "clock" | "specialities";
const KINDS: readonly Kind[] = ["beds", "cots", "clock", "specialities"];
/** Hairlines between cells: 2×2 on phones and tablets, one row on desktop. */
const DIVIDERS = ["", "border-l", "border-t lg:border-t-0 lg:border-l", "border-t border-l lg:border-t-0"];

/** Pips that count out the number they stand for: one per bed, cot or speciality. */
function Pips({ count, cols, className }: { count: number; cols: number; className: string }) {
  return (
    <div aria-hidden className="grid w-max gap-1 sm:gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} data-pip="" className={className} />
      ))}
    </div>
  );
}

/** A 24-hour dial: one tick per hour, all lit. */
function Dial() {
  return (
    <svg aria-hidden viewBox="0 0 80 80" className="size-14 sm:size-20">
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          data-pip=""
          x1="40"
          y1="5"
          x2="40"
          y2={i % 6 === 0 ? 15 : 11}
          transform={`rotate(${i * 15} 40 40)`}
          strokeWidth={i % 6 === 0 ? 2.5 : 1.75}
          strokeLinecap="round"
          className="stroke-teal-300"
        />
      ))}
      <circle cx="40" cy="40" r="3.5" className="fill-champagne" />
    </svg>
  );
}

function Visual({ kind }: { kind: Kind }) {
  switch (kind) {
    case "beds":
      return <Pips count={50} cols={10} className="size-1.5 rounded-[2px] bg-teal-300 sm:size-2.5 sm:rounded-[3px]" />;
    case "cots":
      return <Pips count={15} cols={5} className="size-2.5 rounded-full bg-champagne sm:size-3.5" />;
    case "clock":
      return <Dial />;
    case "specialities":
      return <Pips count={8} cols={4} className="h-2.5 w-4 rounded-full bg-teal-300 sm:h-3.5 sm:w-6" />;
  }
}

/**
 * "Skyline at a glance", the band that sits under the facility film, on the monitor field. Every number is drawn as what it counts:
 * 50 beds, 15 NICU cots, 24 hours, 8 specialities. On first view the marks light up one by one
 * while the numbers count, once; reduced motion shows the finished panel.
 */
export function AtAGlance({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      el.querySelectorAll<HTMLElement>("[data-stat]").forEach((stat, i) => {
        const pips = stat.querySelectorAll("[data-pip]");
        gsap.fromTo(
          pips,
          { opacity: 0.12, scale: 0.6, transformOrigin: "50% 50%" },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "expo.out",
            // Whole group lands in about a second however many marks it has.
            stagger: { amount: Math.min(1, pips.length * 0.04) },
            delay: i * 0.12,
            scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("on-dark relative isolate overflow-hidden bg-teal-950 text-white", className)}>
      <div aria-hidden className="hero-field absolute inset-0 -z-10">
        <div className="monitor-grid absolute inset-0" />
      </div>
      <div className="flex flex-col gap-1 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-8 lg:px-10">
        <h3 className="font-display text-base font-semibold">Skyline at a glance</h3>
        <p className="text-sm text-white/65">Each mark stands for one bed, cot, hour or speciality.</p>
      </div>
      <dl className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} data-stat="" className={cn("flex flex-col border-white/10 px-5 py-7 sm:px-8 sm:py-9 lg:px-10", DIVIDERS[i])}>
            <dt className="order-last mt-2 max-w-[24ch] text-sm leading-snug text-white/75 sm:text-base">{s.label}</dt>
            <dd>
              <div className="mb-4 flex h-14 items-end sm:mb-5 sm:h-20">
                <Visual kind={KINDS[i]} />
              </div>
              <CountUp value={s.value} suffix={s.suffix} className="block font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl" />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
