import Image from "next/image";
import { cn } from "@/lib/utils";
import type { gsap as GSAP } from "@/lib/gsap";

/**
 * The actual Skyline logo split into its symbol and wordmark layers
 * (generated from the original artwork by scripts/process-logo.mjs) so they can be revealed in turn.
 * Pair with `logoRevealTimeline` to animate it.
 */
export function SkylineLogoReveal({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center", className)} data-logo-root="">
      <div className="flex items-center gap-[0.9vw]" role="img" aria-label="Skyline Healthcare — Infinite Care">
        <div data-logo-symbol="" className="relative h-[clamp(5.5rem,12vw,9.5rem)] aspect-[172/270]">
          <Image src="/brand/skyline-symbol.png" alt="" fill priority={priority} sizes="160px" className="object-contain" />
        </div>
        <div data-logo-wordmark="" className="relative h-[clamp(5.5rem,12vw,9.5rem)] aspect-[675/270]">
          <Image src="/brand/skyline-wordmark.png" alt="" fill priority={priority} sizes="(min-width: 768px) 560px, 70vw" className="object-contain" />
        </div>
      </div>
      <span data-logo-line="" className="mt-8 block h-px w-40 origin-left bg-gradient-to-r from-transparent via-champagne to-transparent" />
    </div>
  );
}

/** Builds the logo entrance: symbol rises through a mask, then the wordmark wipes in, then the gold rule draws. */
export function logoRevealTimeline(gsap: typeof GSAP, scope: Element) {
  const symbol = scope.querySelector<HTMLElement>("[data-logo-symbol]");
  const wordmark = scope.querySelector<HTMLElement>("[data-logo-wordmark]");
  const line = scope.querySelector("[data-logo-line]");
  // The symbol first appears alone at the optical centre, then slides into place as the wordmark wipes in.
  const centreOffset = symbol && wordmark ? (wordmark.offsetLeft + wordmark.offsetWidth - symbol.offsetLeft - symbol.offsetWidth) / 2 : 0;
  const tl = gsap.timeline();
  tl.fromTo(
    symbol,
    { clipPath: "inset(100% 0% 0% 0%)", x: centreOffset, y: 28, scale: 0.9, autoAlpha: 1 },
    { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 1.1, ease: "expo.out" },
  )
    .to(symbol, { x: 0, duration: 1.15, ease: "expo.inOut" }, 0.75)
    .fromTo(
      wordmark,
      { clipPath: "inset(0% 100% 0% 0%)", x: -24, autoAlpha: 1 },
      { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: 1.15, ease: "expo.inOut" },
      0.78,
    )
    .fromTo(line, { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, 1.35);
  return tl;
}
