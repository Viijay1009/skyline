import type { ReactNode } from "react";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { cn } from "@/lib/utils";

/** Eyebrow + animated headline + optional lede. Wrap accent words in *asterisks*. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  className,
  align = "left",
  size = "lg",
  dark = false,
  id,
}: {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  className?: string;
  align?: "left" | "center";
  size?: "lg" | "md";
  dark?: boolean;
  id?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <ScrollReveal as="p" className="eyebrow mb-5" y={16}>
        {eyebrow}
      </ScrollReveal>
      <div id={id}>
        <TextReveal
          as="h2"
          text={title}
          className={cn(size === "lg" ? "display-lg" : "display-md", align === "center" && "mx-auto", "max-w-[20ch]")}
          accentClassName={cn("accent-serif", dark ? "text-champagne" : "text-teal-700")}
        />
      </div>
      {lede && (
        <ScrollReveal
          as="p"
          y={20}
          delay={0.15}
          className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-white/70" : "text-slate", align === "center" && "mx-auto")}
        >
          {lede}
        </ScrollReveal>
      )}
    </div>
  );
}
