import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { departments } from "@/lib/data/departments";
import { SectionHeading } from "@/components/shared/SectionHeading";

/**
 * The eight departments as photo cards: a grid of four on desktop, two on tablets and a
 * swipeable rail on phones. On devices with hover, the summary slides up on hover or focus;
 * on touch screens it is always shown.
 */
export function DepartmentShowcase() {
  return (
    <section className="relative bg-mist py-24 md:py-32" aria-labelledby="departments-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="departments-heading"
            eyebrow="Our departments"
            title="Advanced healthcare, *tailored to you.*"
            lede="From pregnancy and newborn intensive care to surgery, orthopaedics and heart health — eight specialities working together under one roof."
          />
          <Link href="/departments" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-teal-700">
            <span className="border-b border-current pb-0.5">All departments</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-16 lg:grid-cols-4">
          {departments.map((d) => (
            <li key={d.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
              <Link
                href={`/departments/${d.slug}`}
                className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[1.5rem] rounded-tl-[3.5rem] bg-navy-800 text-white shadow-[0_1px_2px_rgb(6_42_51/0.08)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgb(6_42_51/0.45)] focus-visible:shadow-[0_24px_48px_-20px_rgb(6_42_51/0.45)]"
              >
                <Image
                  src={d.image}
                  alt={d.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw"
                  className="-z-20 object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />

                <span
                  aria-hidden
                  className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-colors duration-200 group-hover:border-champagne group-hover:bg-champagne group-hover:text-navy-900 group-focus-visible:border-champagne group-focus-visible:bg-champagne group-focus-visible:text-navy-900"
                >
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>

                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{d.name}</h3>
                  {/* Hover devices reveal the summary; touch devices always show it. */}
                  <div className="grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
                    <p className="overflow-hidden">
                      <span className="line-clamp-3 pt-2 text-sm leading-relaxed text-white/80">{d.summary}</span>
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
