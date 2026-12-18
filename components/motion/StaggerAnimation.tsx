"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type StaggerProps<T extends ElementType> = {
  as?: T;
  stagger?: number;
  y?: number;
  start?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Reveals each direct child in sequence as the group scrolls into view (batched for long grids). */
export function StaggerAnimation<T extends ElementType = "div">({
  as,
  stagger = 0.08,
  y = 32,
  start = "top 90%",
  children,
  ...rest
}: StaggerProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const items = Array.from(el.children) as HTMLElement[];
      gsap.set(items, { opacity: 0, y });
      ScrollTrigger.batch(items, {
        start,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger, duration: 1, overwrite: true }),
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-stagger="" {...rest}>
      {children}
    </Tag>
  );
}
