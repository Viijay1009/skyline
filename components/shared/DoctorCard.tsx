import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Doctor } from "@/lib/data/doctors";
import { getDepartment } from "@/lib/data/departments";
import { cn } from "@/lib/utils";

/** Portrait card: image settles from greyscale to colour and lifts on hover/focus. */
export function DoctorCard({ doctor, className, priority = false }: { doctor: Doctor; className?: string; priority?: boolean }) {
  const department = getDepartment(doctor.department);
  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      className={cn("group block rounded-[1.75rem] focus-visible:outline-offset-4", className)}
      aria-label={`${doctor.name}, ${doctor.designation} — view profile`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] rounded-br-[4rem] bg-aqua">
        <Image
          src={doctor.photo}
          alt={`Portrait of ${doctor.name}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 80vw"
          className="object-cover grayscale-[35%] transition-[transform,filter] duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-visible:grayscale-0"
          style={{ objectPosition: doctor.focus ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-white text-navy-800 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
        {doctor.highlight && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-800 backdrop-blur">
            {doctor.highlight}
          </span>
        )}
      </div>
      <div className="mt-5 px-1">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{department?.name}</p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-teal-700">{doctor.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate">{doctor.designation}</p>
      </div>
    </Link>
  );
}
