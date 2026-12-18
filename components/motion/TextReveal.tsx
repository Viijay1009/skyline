"use client";

import { Fragment, useRef, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  as?: ElementType;
  /** Text to reveal. Wrap words in *asterisks* to set them in the serif accent face. */
  text: string;
  className?: string;
  accentClassName?: string;
  /** "scroll" waits for the viewport; "mount" plays immediately; "manual" leaves it to a parent timeline. */
  trigger?: "scroll" | "mount" | "manual";
  delay?: number;
  stagger?: number;
};

function parse(text: string) {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .flatMap((chunk) => {
      const accent = chunk.startsWith("*") && chunk.endsWith("*");
      return chunk
        .replace(/\*/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, accent }));
    });
}

/** Word-by-word masked reveal. The full sentence stays in the accessible name. */
export function TextReveal({
  as,
  text,
  className,
  accentClassName = "accent-serif text-teal-700",
  trigger = "scroll",
  delay = 0,
  stagger = 0.06,
}: TextRevealProps) {
  const Tag = (as ?? "h2") as ElementType;
  const ref = useRef<HTMLElement>(null);
  const words = parse(text);
  const plain = text.replace(/\*/g, "");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || trigger === "manual" || prefersReducedMotion()) return;
      const targets = el.querySelectorAll<HTMLElement>("[data-word]");
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(
        targets,
        { yPercent: 115, y: 0, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.25,
          stagger,
          delay,
          ease: "expo.out",
          scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", toggleActions: "play none none none" } : undefined,
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-text-reveal="" aria-label={plain} className={className}>
      {words.map(({ word, accent }, i) => (
        <Fragment key={i}>
          <span aria-hidden className="-mb-[0.14em] inline-flex overflow-hidden pb-[0.14em] align-bottom">
            <span data-word="" className={cn("inline-block will-change-transform", accent && accentClassName)}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
