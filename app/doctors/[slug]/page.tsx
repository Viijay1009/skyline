import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, Phone, Stethoscope } from "lucide-react";
import { doctors, getDoctor, getDoctorsByDepartment } from "@/lib/data/doctors";
import { getDepartment } from "@/lib/data/departments";
import { site } from "@/lib/data/site";
import { pageMetadata, physicianSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageReveal } from "@/components/motion/PageReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { AppointmentBand } from "@/components/shared/AppointmentBand";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return pageMetadata({
    title: `${doctor.name} — ${doctor.designation}`,
    description: `${doctor.name}, ${doctor.designation} at Skyline Healthcare, Kolathur, Chennai. ${doctor.bio[0].slice(0, 110)}…`,
    path: `/doctors/${doctor.slug}`,
    image: doctor.photo,
    type: "profile",
  });
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[slug]">) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();
  const department = getDepartment(doctor.department);
  const colleagues = getDoctorsByDepartment(doctor.department).filter((d) => d.slug !== doctor.slug);
  const others = colleagues.length ? colleagues : doctors.filter((d) => d.slug !== doctor.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={physicianSchema(doctor, department?.name ?? "")} />
      <PageReveal className="relative overflow-hidden">
        <section className="pb-20 pt-32 md:pb-28 md:pt-44">
          <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[36rem] rounded-full bg-aqua blur-3xl" />
          <div className="container-x">
            <div data-hero-item="">
              <Breadcrumbs
                className="mb-10"
                items={[
                  { name: "Doctors", href: "/doctors" },
                  { name: doctor.name, href: `/doctors/${doctor.slug}` },
                ]}
              />
            </div>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div data-hero-item="" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-br-[7rem] bg-aqua">
                  <div data-hero-media="" className="absolute inset-0">
                    <Image
                      src={doctor.photo}
                      alt={`Portrait of ${doctor.name}, ${doctor.designation}`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: doctor.focus ?? "center" }}
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                {department && (
                  <p data-hero-item="" className="eyebrow mb-5">
                    <Link href={`/departments/${department.slug}`} className="hover:underline">
                      {department.name}
                    </Link>
                  </p>
                )}
                <h1 data-hero-item="" className="display-lg">
                  {doctor.name}
                </h1>
                <p data-hero-item="" className="mt-4 font-display text-xl font-medium text-teal-700 md:text-2xl">
                  {doctor.designation}
                </p>
                <dl data-hero-item="" className="mt-8 grid gap-4 border-y border-line py-6 sm:grid-cols-2">
                  {doctor.qualifications && (
                    <div className="flex gap-3">
                      <Award className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Qualifications</dt>
                        <dd className="mt-1 font-medium">{doctor.qualifications}</dd>
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Stethoscope className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Department</dt>
                      <dd className="mt-1 font-medium">{department?.name}</dd>
                    </div>
                  </div>
                  {doctor.highlight && (
                    <div className="flex gap-3">
                      <Award className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Training</dt>
                        <dd className="mt-1 font-medium">{doctor.highlight}</dd>
                      </div>
                    </div>
                  )}
                </dl>
                <div data-hero-item="" className="mt-8 space-y-5 text-lg leading-relaxed text-slate">
                  {doctor.bio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div data-hero-item="" className="mt-10 flex flex-wrap gap-3">
                  <Link href={`/appointment?doctor=${doctor.slug}`} className={buttonVariants({ variant: "primary", size: "lg" })}>
                    Book with {doctor.shortName} <ArrowRight />
                  </Link>
                  <a href={site.phone.main.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
                    <Phone /> {site.phone.main.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageReveal>

      <section className="bg-mist py-20 md:py-24" aria-labelledby="interests-heading">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4" y={20}>
            <p className="eyebrow mb-4">Clinical interests</p>
            <h2 id="interests-heading" className="display-md">
              Areas of <span className="accent-serif text-teal-700">expertise</span>
            </h2>
          </ScrollReveal>
          <StaggerAnimation as="ul" className="flex flex-wrap content-start gap-2.5 lg:col-span-8" stagger={0.04}>
            {doctor.interests.map((interest) => (
              <li key={interest} className="rounded-full border border-line bg-white px-5 py-2.5 font-medium">
                {interest}
              </li>
            ))}
          </StaggerAnimation>
        </div>
      </section>

      <section className="py-24" aria-labelledby="colleagues-heading">
        <div className="container-x">
          <h2 id="colleagues-heading" className="display-md">
            {colleagues.length ? (
              <>
                More from <span className="accent-serif text-teal-700">{department?.name}</span>
              </>
            ) : (
              <>
                Other <span className="accent-serif text-teal-700">specialists</span>
              </>
            )}
          </h2>
          <StaggerAnimation className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {others.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </StaggerAnimation>
        </div>
      </section>

      <AppointmentBand department={doctor.department} title={`Request an appointment with ${doctor.shortName}.`} />
    </>
  );
}
