import Image from "next/image";
import type { ReactNode } from "react";
import { PageReveal } from "@/components/motion/PageReveal";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: Crumb[];
  image?: { src: string; alt: string; position?: string };
  children?: ReactNode;
  /** "media" = cinematic full-bleed image; "editorial" = typographic hero on ivory. */
  variant?: "media" | "editorial";
};

/** Shared hero for inner pages, revealed by PageReveal on load. */
export function PageHero({ eyebrow, title, lede, crumbs, image, children, variant = image ? "media" : "editorial" }: PageHeroProps) {
  if (variant === "media" && image) {
    return (
      <PageReveal className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
        <section className="relative flex min-h-[78svh] items-end pb-14 pt-44 md:min-h-[82svh] md:pb-20">
          <div data-hero-media="" className="absolute inset-0 -z-10">
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: image.position ?? "center" }} />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/35" />
          <div className="container-x">
            <div data-hero-item="">
              <Breadcrumbs items={crumbs} light className="mb-8" />
            </div>
            <p data-hero-item="" className="eyebrow mb-5">
              {eyebrow}
            </p>
            <h1 data-hero-item="" className="display-lg max-w-[18ch]">
              {title}
            </h1>
            {lede && (
              <p data-hero-item="" className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
                {lede}
              </p>
            )}
            {children && (
              <div data-hero-item="" className="mt-9">
                {children}
              </div>
            )}
          </div>
        </section>
      </PageReveal>
    );
  }

  return (
    <PageReveal className="relative overflow-hidden">
      <section className={cn("relative pb-14 pt-36 md:pb-20 md:pt-48")}>
        <div aria-hidden className="absolute -right-32 top-10 -z-10 size-[30rem] rounded-full bg-aqua blur-3xl" />
        <div className="container-x">
          <div data-hero-item="">
            <Breadcrumbs items={crumbs} className="mb-10" />
          </div>
          <p data-hero-item="" className="eyebrow mb-5">
            {eyebrow}
          </p>
          <h1 data-hero-item="" className="display-lg max-w-[20ch]">
            {title}
          </h1>
          {lede && (
            <p data-hero-item="" className="lede mt-6 max-w-2xl">
              {lede}
            </p>
          )}
          {children && (
            <div data-hero-item="" className="mt-9">
              {children}
            </div>
          )}
        </div>
      </section>
    </PageReveal>
  );
}
