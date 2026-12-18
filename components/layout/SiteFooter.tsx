import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { departments } from "@/lib/data/departments";
import { site } from "@/lib/data/site";
import { InstagramIcon, YoutubeIcon } from "@/components/shared/icons";
import { buttonVariants } from "@/components/ui/button";

const quickLinks = [
  { label: "About Skyline", href: "/about" },
  { label: "Our doctors", href: "/doctors" },
  { label: "Facilities", href: "/facilities" },
  { label: "Health library", href: "/blogs" },
  { label: "Book an appointment", href: "/appointment" },
  { label: "Contact & directions", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="on-dark relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-navy-900 text-white md:rounded-tl-[5rem] md:rounded-tr-none">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-teal-700/25 blur-3xl" />
      <div className="container-x relative">
        {/* Closing statement */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <p className="max-w-3xl font-display text-[clamp(2.2rem,1.5rem+3vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Trust us with <span className="accent-serif text-champagne">your health.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/appointment" className={buttonVariants({ variant: "champagne", size: "lg" })}>
              Book an appointment
            </Link>
            <a href={site.phone.main.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
              <Phone /> {site.phone.main.display}
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Skyline Healthcare — home" className="flex h-14 items-center gap-3">
              <span className="relative h-full aspect-[172/270]">
                <Image src="/brand/skyline-symbol-solid.png" alt="" fill sizes="40px" className="object-contain" />
              </span>
              <span className="relative h-full w-44">
                <Image src="/brand/skyline-wordmark-white.png" alt="Skyline Healthcare — Infinite Care" fill sizes="180px" className="object-contain object-left" />
              </span>
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">{site.description}</p>
            <div className="mt-6 flex gap-3">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-champagne hover:text-champagne">
                <InstagramIcon className="size-5" />
              </a>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-champagne hover:text-champagne">
                <YoutubeIcon className="size-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Departments" className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Departments</h2>
            <ul className="mt-5 space-y-2.5">
              {departments.map((d) => (
                <li key={d.slug}>
                  <Link href={`/departments/${d.slug}`} className="text-white/75 transition hover:text-white">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Explore</h2>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/75 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Visit &amp; contact</h2>
            <address className="mt-5 space-y-4 not-italic text-white/75">
              <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className="flex gap-3 leading-relaxed transition hover:text-white">
                <MapPin className="mt-1 size-4 shrink-0 text-champagne" aria-hidden />
                <span>{site.address.full}</span>
              </a>
              <a href={site.phone.main.href} className="flex gap-3 transition hover:text-white">
                <Phone className="mt-1 size-4 shrink-0 text-champagne" aria-hidden />
                <span>
                  {site.phone.main.display} <span className="text-white/50">· 24/7</span>
                  <br />
                  {site.phone.teleConsultation.display} <span className="text-white/50">· Tele-consultation</span>
                </span>
              </a>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all transition hover:text-white">
                <Mail className="mt-1 size-4 shrink-0 text-champagne" aria-hidden />
                {site.email}
              </a>
              <p className="flex gap-3">
                <Clock className="mt-1 size-4 shrink-0 text-champagne" aria-hidden />
                {site.hours}
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-white">
                Terms &amp; conditions
              </Link>
            </li>
            <li>
              <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                Get directions <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
