import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFacility, type Facility } from "@/lib/data/facilities";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { cn } from "@/lib/utils";

const tiles: { slug: string; className: string }[] = [
  { slug: "operation-theatre", className: "md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto" },
  { slug: "recovery-ward", className: "md:col-span-5 aspect-[16/10]" },
  { slug: "inpatient-room", className: "md:col-span-5 aspect-[16/10]" },
  { slug: "monitoring-area", className: "md:col-span-6 aspect-[16/10]" },
  { slug: "pharmacy", className: "md:col-span-6 aspect-[16/10]" },
];

function Tile({ facility, className, index }: { facility: Facility; className: string; index: number }) {
  return (
    <ImageMaskReveal className={cn("group rounded-[1.75rem]", index === 0 && "md:rounded-tl-[6rem]", className)} delay={index * 0.06}>
      <div className="absolute inset-0">
        <Image src={facility.image} alt={facility.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
        <h3 className="font-display text-xl font-semibold md:text-2xl">{facility.name}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">{facility.description}</p>
      </div>
    </ImageMaskReveal>
  );
}

/** Bento of the clinical spaces, using frames from Skyline's own facility tour. */
export function Infrastructure() {
  return (
    <section className="bg-mist py-24 md:py-32" aria-labelledby="infrastructure-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="infrastructure-heading"
            eyebrow="Infrastructure & facilities"
            title="State-of-the-art facilities, *real and ready.*"
            lede="Every image here is taken from our own facility tour — the spaces you will see when you walk through our doors."
          />
          <Link href="/facilities" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-teal-700">
            <span className="border-b border-current pb-0.5">Explore facilities</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-5">
          {tiles.map((t, i) => {
            const facility = getFacility(t.slug);
            return facility ? <Tile key={t.slug} facility={facility} className={t.className} index={i} /> : null;
          })}
        </div>
      </div>
    </section>
  );
}
