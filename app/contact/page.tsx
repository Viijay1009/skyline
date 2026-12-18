import Link from "next/link";
import { ArrowRight, Clock, Mail, Phone, Video } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/data/site";
import { PageHero } from "@/components/shared/PageHero";
import { LocationBlock } from "@/components/shared/LocationBlock";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { InstagramIcon, YoutubeIcon } from "@/components/shared/icons";
import { buttonVariants } from "@/components/ui/button";

export const metadata = pageMetadata({
  title: "Contact Us & Directions",
  description: `Contact Skyline Healthcare, Kolathur, Chennai. Call ${site.phone.main.display} (open 24 hours), tele-consultation ${site.phone.teleConsultation.display}, or email ${site.email}.`,
  path: "/contact",
});

const channels = [
  { icon: Phone, label: "Call us · 24/7", value: site.phone.main.display, href: site.phone.main.href },
  { icon: Video, label: "Tele-consultation", value: site.phone.teleConsultation.display, href: site.phone.teleConsultation.href },
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "Operating hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Connect with us for <span className="accent-serif text-teal-700">quality healthcare.</span>
          </>
        }
        lede="Need assistance? We’re ready to help — call us any time, day or night, or send an appointment enquiry."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      >
        <Link href="/appointment" className={buttonVariants({ variant: "primary", size: "lg" })}>
          Request an appointment <ArrowRight />
        </Link>
      </PageHero>

      <section className="container-x" aria-label="Ways to reach us">
        <StaggerAnimation as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {channels.map(({ icon: Icon, label, value, href }, i) => {
            const body = (
              <>
                <Icon className={`size-6 ${i === 0 ? "text-champagne" : "text-teal-700"}`} aria-hidden />
                <span className={`mt-10 block text-xs font-semibold uppercase tracking-[0.18em] ${i === 0 ? "text-white/60" : "text-slate"}`}>{label}</span>
                <span className="mt-2 block font-display text-xl font-semibold [overflow-wrap:anywhere]">{value}</span>
              </>
            );
            const cls = `block h-full rounded-[1.75rem] p-7 transition ${i === 0 ? "bg-navy-800 text-white hover:bg-navy-900" : "border border-line bg-white hover:border-teal-700"}`;
            return (
              <li key={label} className="min-w-0">
                {href ? (
                  <a href={href} className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </StaggerAnimation>
        <div className="mt-8 flex items-center gap-4 text-sm text-slate">
          <span>Follow us</span>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-navy-800 hover:text-teal-700">
            <InstagramIcon className="size-4" /> Instagram
          </a>
          <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-navy-800 hover:text-teal-700">
            <YoutubeIcon className="size-4" /> YouTube
          </a>
        </div>
      </section>

      <LocationBlock />
    </>
  );
}
