"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right";

const hidden: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Reveals an image with an expanding clip-path while the image inside settles from a slight zoom.
 * Optional `parallax` drifts the inner image while the frame scrolls.
 */
export function ImageMaskReveal({
  children,
  className,
  direction = "up",
  parallax = 0,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  /** Percentage of vertical drift for the inner image (e.g. 8). */
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const inner = el.firstElementChild as HTMLElement | null;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" }, delay });
      tl.fromTo(el, { clipPath: hidden[direction] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
      if (inner) tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0.1);
      if (inner && parallax) {
        gsap.fromTo(
          inner,
          { yPercent: -parallax / 2 },
          {
            yPercent: parallax / 2,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-mask-reveal="" className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}
