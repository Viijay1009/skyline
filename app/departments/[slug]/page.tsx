import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ClipboardList, Phone, Siren, Video } from "lucide-react";
import { departments, getDepartment } from "@/lib/data/departments";
import { getDoctorsByDepartment } from "@/lib/data/doctors";
import { getFacility } from "@/lib/data/facilities";
import { site } from "@/lib/data/site";
import { pageMetadata, hospitalId } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { AppointmentBand } from "@/components/shared/AppointmentBand";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/departments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartment(slug);
  if (!department) return {};
  return pageMetadata({
    title: `${department.name} in Kolathur, Chennai`,
    description: `${department.summary} ${department.name} at Skyline Healthcare, Kolathur — book an appointment or call ${site.phone.main.display}.`,
    path: `/departments/${department.slug}`,
  });
}

export default async function DepartmentPage({ params }: PageProps<"/departments/[slug]">) {
  const { slug } = await params;
  const department = getDepartment(slug);
  if (!department) notFound();

  const team = getDoctorsByDepartment(department.slug);
  const related = department.facilities.map(getFacility).filter((f) => f !== undefined);
  const index = departments.findIndex((d) => d.slug === department.slug);
  const next = departments[(index + 1) % departments.length];

  const patientInfo = [
    {
      icon: ClipboardList,
      title: "Before your visit",
      body: "Please bring previous prescriptions, investigation reports and a list of current medicines so your specialist has the full picture.",
    },
    {
      icon: Phone,
      title: "Appointments are confirmed by phone",
      body: `Send an enquiry online or call ${site.phone.main.display}. Our team will confirm the doctor’s availability and your time.`,
    },
    {
      icon: Video,
      title: "Tele-consultation",
      body: `For tele-consultation, call ${site.phone.teleConsultation.display}.`,
    },
    ...(department.emergency
      ? [{ icon: Siren, title: "Emergencies, 24/7", body: `${department.emergency} Call ${site.phone.main.display} at any hour.` }]
      : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: `${department.name} — ${site.name}`,
          url: absoluteUrl(`/departments/${department.slug}`),
          description: department.summary,
          about: { "@type": "MedicalSpecialty", name: department.name },
          publisher: { "@id": hospitalId },
          mainEntity: {
            "@type": "MedicalClinic",
            name: `${department.name}, ${site.name}`,
            parentOrganization: { "@id": hospitalId },
            telephone: site.phone.main.e164,
            availableService: department.serviceGroups.flatMap((g) => g.items).slice(0, 30).map((name) => ({ "@type": "MedicalProcedure", name })),
          },
        }}
      />
      <PageHero
        eyebrow="Department"
        title={department.name}
        lede={department.tagline}
        crumbs={[
          { name: "Departments", href: "/departments" },
          { name: department.name, href: `/departments/${department.slug}` },
        ]}
        image={{ src: department.heroImage, alt: department.heroAlt }}
      >
        <div className="flex flex-wrap gap-3">
          <Link href={`/appointment?department=${department.slug}`} className={buttonVariants({ variant: "champagne", size: "lg" })}>
            Book an appointment <ArrowRight />
          </Link>
          <a href={site.phone.teleConsultation.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
            <Video /> Tele-consultation
          </a>
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="py-24 md:py-32" aria-labelledby="intro-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ScrollReveal as="p" className="eyebrow mb-5" y={16}>
              About the department
            </ScrollReveal>
            <ScrollReveal as="h2" id="intro-heading" className="display-md max-w-[20ch]" y={24}>
              {department.tagline}
            </ScrollReveal>
            <ScrollReveal className="mt-8 space-y-5 text-lg leading-relaxed text-slate" y={20}>
              {department.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </ScrollReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ImageMaskReveal className="aspect-[4/5] rounded-[2rem] rounded-tl-[6rem]" parallax={8}>
              <div className="absolute inset-0">
                <Image src={department.image} alt={department.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section className="bg-mist py-24 md:py-28" aria-labelledby="team-heading">
        <div className="container-x">
          <SectionHeading id="team-heading" eyebrow="Our specialists" title={`${department.name} *specialists.*`} size="md" />
          {team.length > 0 ? (
            <StaggerAnimation className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
              {team.map((doctor) => (
                <DoctorCard key={doctor.slug} doctor={doctor} />
              ))}
            </StaggerAnimation>
          ) : (
            <ScrollReveal className="mt-10 max-w-2xl rounded-[1.75rem] bg-white p-8" y={20}>
              <p className="text-lg leading-relaxed text-navy-800">
                Specialist consultations in {department.name.toLowerCase()} are arranged by appointment.
              </p>
              <p className="mt-3 leading-relaxed text-slate">
                Call us on{" "}
                <a href={site.phone.main.href} className="font-semibold text-teal-700 underline">
                  {site.phone.main.display}
                </a>{" "}
                or send an enquiry, and our team will confirm the consultant and timing with you.
              </p>
              <Link href={`/appointment?department=${department.slug}`} className={`${buttonVariants({ variant: "primary" })} mt-6`}>
                Request a consultation <ArrowRight />
              </Link>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="py-24 md:py-32" aria-labelledby="services-heading">
        <div className="container-x">
          <SectionHeading id="services-heading" eyebrow="Services" title="What we *treat and offer.*" size="md" />
          <StaggerAnimation className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line md:grid-cols-2 xl:grid-cols-3" stagger={0.05}>
            {department.serviceGroups.map((group, i) => (
              <article key={group.title} className="bg-ivory p-7 md:p-9">
                <p className="font-display text-sm font-semibold text-teal-700">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-xl font-semibold">{group.title}</h3>
                {group.description && <p className="mt-3 text-sm leading-relaxed text-slate">{group.description}</p>}
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.95rem] text-navy-800">
                      <Check className="mt-1 size-4 shrink-0 text-teal-700" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </StaggerAnimation>

          {(department.conditions || department.diagnostics) && (
            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              {department.conditions && (
                <ScrollReveal y={24}>
                  <h3 className="font-display text-2xl font-semibold">Conditions we treat</h3>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {department.conditions.map((c) => (
                      <li key={c} className="rounded-full bg-aqua px-4 py-2 text-sm font-medium text-teal-900">
                        {c}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}
              {department.diagnostics && (
                <ScrollReveal y={24} delay={0.1}>
                  <h3 className="font-display text-2xl font-semibold">Diagnostic services</h3>
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {department.diagnostics.map((c) => (
                      <li key={c} className="border-b border-line py-3 text-[0.95rem]">
                        {c}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}
            </div>
          )}
          <ScrollReveal as="p" className="mt-16 max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-navy-800" y={20}>
            {department.closing}
          </ScrollReveal>
        </div>
      </section>

      {/* Facilities */}
      {related.length > 0 && (
        <section className="on-dark bg-navy-900 py-24 text-white md:py-28" aria-labelledby="facilities-heading">
          <div className="container-x">
            <SectionHeading id="facilities-heading" eyebrow="Available facilities" title="Where your *care happens.*" size="md" dark />
            <StaggerAnimation className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
              {related.map((f) => (
                <figure key={f.slug} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                    <Image src={f.imageSmall} alt={f.alt} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <figcaption className="mt-4">
                    <span className="block font-display text-lg font-semibold">{f.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/65">{f.description}</span>
                  </figcaption>
                </figure>
              ))}
            </StaggerAnimation>
          </div>
        </section>
      )}

      {/* Patient information */}
      <section className="py-24 md:py-28" aria-labelledby="patient-info-heading">
        <div className="container-x">
          <SectionHeading id="patient-info-heading" eyebrow="Patient information" title="Planning *your visit.*" size="md" />
          <StaggerAnimation className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
            {patientInfo.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-[1.5rem] border border-line bg-white p-7">
                <Icon className="size-6 text-teal-700" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{body}</p>
              </div>
            ))}
          </StaggerAnimation>
        </div>
      </section>

      <section className="container-x" aria-label="Next department">
        <Link href={`/departments/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-10">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate">Next department</span>
            <span className="mt-2 block font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-semibold tracking-tight transition-colors group-hover:text-teal-700">
              {next.name}
            </span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </Link>
      </section>

      <AppointmentBand department={department.slug} title={`Book a ${department.name} consultation.`} />
    </>
  );
}
