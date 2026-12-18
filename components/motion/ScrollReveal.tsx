"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type ScrollRevealProps<T extends ElementType> = {
  as?: T;
  y?: number;
  delay?: number;
  duration?: number;
  /** ScrollTrigger start position. */
  start?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Fades and lifts an element into view once it scrolls into the viewport. */
export function ScrollReveal<T extends ElementType = "div">({
  as,
  y = 40,
  delay = 0,
  duration = 1.2,
  start = "top 88%",
  children,
  ...rest
}: ScrollRevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { opacity: 0, y },
        { opacity: 1, y: 0, delay, duration, scrollTrigger: { trigger: el, start, toggleActions: "play none none none" } },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}
