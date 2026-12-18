"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Plays an entrance sequence for page heroes on mount: every descendant marked
 * `data-hero-item` rises in order, and `data-hero-media` settles from a soft zoom.
 */
export function PageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const items = el.querySelectorAll<HTMLElement>("[data-hero-item]");
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      const media = el.querySelector<HTMLElement>("[data-hero-media]");
      if (media) tl.fromTo(media, { scale: 1.12 }, { scale: 1, duration: 2 }, 0);
      tl.fromTo(items, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.09 }, 0.1);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
