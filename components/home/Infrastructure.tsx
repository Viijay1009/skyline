import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFacility, type Facility } from "@/lib/data/facilities";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { cn } from "@/lib/utils";

/** The theatre leads with its caption beside it; the other four sit two by two beneath. */
const FEATURE = "operation-theatre";
const REST = ["recovery-ward", "inpatient-room", "monitoring-area", "pharmacy"];

/**
 * A facility frame shown whole at the film's 2.37:1, so the beds and equipment along the lower edge stay
 * in view; the caption sits under (or beside) the photo instead of over it.
 */
function Frame({
  facility,
  sizes,
  delay,
  className,
}: {
  facility: Facility;
  sizes: string;
  delay: number;
  className?: string;
}) {
  return (
    <ImageMaskReveal
      className={cn(
        "aspect-[2400/1013] rounded-[1.5rem] bg-teal-50 lg:rounded-[1.75rem]",
        className,
      )}
      delay={delay}
    >
      <div className="absolute inset-0">
        <Image
          src={facility.image}
          alt={facility.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
    </ImageMaskReveal>
  );
}

function Caption({
  facility,
  className,
}: {
  facility: Facility;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="font-display text-xl font-semibold text-navy-800 md:text-2xl">
        {facility.name}
      </h3>
      <p className="mt-2 max-w-md leading-relaxed text-slate">
        {facility.description}
      </p>
    </div>
  );
}

/** The clinical spaces, using frames from Skyline's own facility tour. */
export function Infrastructure() {
  const lead = getFacility(FEATURE);
  return (
    <section
      className="bg-mist py-24 md:py-32"
      aria-labelledby="infrastructure-heading"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="infrastructure-heading"
            eyebrow="Infrastructure & facilities"
            title="State-of-the-art facilities, *real and ready.*"
            lede="Every image here is taken from our own facility tour — the spaces you will see when you walk through our doors."
          />
          <Link
            href="/facilities"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-teal-700"
          >
            <span className="border-b border-current pb-0.5">
              Explore facilities
            </span>
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        {lead && (
          <figure className="group mt-14 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Frame
              facility={lead}
              sizes="(min-width: 1024px) 66vw, 100vw"
              delay={0}
              className="lg:col-span-8"
            />
            <figcaption className="lg:col-span-4 lg:pb-2">
              <Caption facility={lead} />
            </figcaption>
          </figure>
        )}
        <div className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:mt-16 lg:gap-x-8 lg:gap-y-14">
          {REST.map((slug, i) => {
            const facility = getFacility(slug);
            return facility ? (
              <figure key={slug} className="group">
                <Frame
                  facility={facility}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  delay={(i % 2) * 0.08}
                />
                <figcaption className="mt-5">
                  <Caption facility={facility} />
                </figcaption>
              </figure>
            ) : null;
          })}
        </div>
      </div>
    </section>
  );
}
