import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/data/site";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

/** Closing call-to-action used across inner pages. */
export function AppointmentBand({
  title = "Get the care you deserve.",
  body = "Send us an appointment enquiry and our team will call you to confirm a time with the right specialist.",
  department,
}: {
  title?: string;
  body?: string;
  department?: string;
}) {
  const href = department ? `/appointment?department=${department}` : "/appointment";
  return (
    <section className="container-x mt-24 md:mt-32">
      <ScrollReveal className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-navy-800 px-6 py-14 text-white md:rounded-[2.5rem] md:rounded-br-[6rem] md:px-16 md:py-20">
        <Image src="/images/hero-frames/reception.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/40" />
        <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow mb-5">Appointments</p>
            <h2 className="display-md max-w-[18ch]">{title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href={href} className={buttonVariants({ variant: "champagne", size: "lg" })}>
              Request an appointment <ArrowRight />
            </Link>
            <a href={site.phone.teleConsultation.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
              <Phone /> Tele-consultation
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
