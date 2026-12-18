import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { departments } from "@/lib/data/departments";
import { getDoctorsByDepartment } from "@/lib/data/doctors";
import { PageHero } from "@/components/shared/PageHero";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { AppointmentBand } from "@/components/shared/AppointmentBand";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Departments & Medical Services",
  description:
    "Obstetrics & Gynaecology, Paediatrics & Neonatology, Gastroenterology, General & GI Surgery, Orthopaedics & Trauma, Nephrology, Cardiology and Anesthesiology at Skyline Healthcare, Kolathur.",
  path: "/departments",
});

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Departments"
        title={
          <>
            Comprehensive care for <span className="accent-serif text-teal-700">every stage of life.</span>
          </>
        }
        lede="At Skyline Healthcare, we provide comprehensive and specialized healthcare services designed to meet the unique needs of every patient — with modern facilities and experienced specialists."
        crumbs={[{ name: "Departments", href: "/departments" }]}
      />

      <section className="pb-8" aria-label="All departments">
        <StaggerAnimation as="ul" className="container-x grid gap-5 md:grid-cols-2 xl:grid-cols-3" stagger={0.07}>
          {departments.map((d, i) => {
            const team = getDoctorsByDepartment(d.slug);
            const feature = i === 0 || i === 1;
            return (
              <li key={d.slug} className={cn(feature && "xl:col-span-1")}>
                <Link
                  href={`/departments/${d.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(16,47,67,0.45)]"
                >
                  <div className={cn("relative aspect-[16/10] overflow-hidden", i % 2 === 0 ? "rounded-br-[4rem]" : "rounded-bl-[4rem]")}>
                    <Image
                      src={d.image}
                      alt={d.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-semibold text-navy-800 backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-teal-700">{d.name}</h2>
                    <p className="mt-3 flex-1 leading-relaxed text-slate">{d.summary}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
                      <span className="text-slate">
                        {team.length > 0 ? `${team.length} specialist${team.length > 1 ? "s" : ""}` : "Specialist consultation by appointment"}
                      </span>
                      <span className="grid size-10 place-items-center rounded-full border border-line transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </StaggerAnimation>
      </section>

      <AppointmentBand />
    </>
  );
}
