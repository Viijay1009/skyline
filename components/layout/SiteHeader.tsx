"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Clock, Menu, Phone, X } from "lucide-react";
import { gsap, useGSAP, INTRO_COMPLETE_EVENT, introIsPlaying, prefersReducedMotion } from "@/lib/gsap";
import { mainNav, site } from "@/lib/data/site";
import { departments } from "@/lib/data/departments";
import { buttonVariants } from "@/components/ui/button";
import { InstagramIcon, YoutubeIcon } from "@/components/shared/icons";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <span className="relative block h-11 w-[9.5rem] sm:h-12 sm:w-[10.5rem]">
      <Image src="/brand/skyline-logo.png" alt="Skyline Healthcare" fill priority sizes="170px" className="object-contain object-left" />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const deptRef = useRef<HTMLLIElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMenuOpen(false);
      setDeptOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Dismiss the departments panel on outside click / Escape.
  useEffect(() => {
    if (!deptOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!deptRef.current?.contains(e.target as Node)) setDeptOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDeptOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [deptOpen]);

  // Mobile menu: lock scroll, trap Escape, animate links.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      if (!menuOpen || !panel.current || prefersReducedMotion()) return;
      gsap.fromTo(
        panel.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" },
      );
      gsap.fromTo(
        panel.current.querySelectorAll("[data-menu-item]"),
        { yPercent: 60, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.05, delay: 0.25, ease: "expo.out" },
      );
    },
    { dependencies: [menuOpen] },
  );

  // Hold the header back during the intro, then slide it in with the hero.
  useGSAP(() => {
    const el = header.current;
    if (!el || !introIsPlaying() || prefersReducedMotion()) return;
    gsap.set(el, { autoAlpha: 0, y: -24 });
    const show = () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 1.1, delay: 0.25, ease: "expo.out" });
    window.addEventListener(INTRO_COMPLETE_EVENT, show, { once: true });
    return () => window.removeEventListener(INTRO_COMPLETE_EVENT, show);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        ref={header}
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-white/95 text-navy-800 backdrop-blur-xl transition-shadow duration-300",
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(16,47,67,0.25)]" : "shadow-[0_1px_0_rgba(16,47,67,0.08)]",
        )}
      >
        {/* Utility strip: the emergency line first, always one glance away (collapses on scroll). */}
        <div
          className={cn(
            "hidden overflow-hidden bg-teal-950 text-white/80 transition-[max-height,opacity] duration-300 ease-out lg:block",
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="container-x flex h-10 items-center justify-between text-[0.85rem]">
            <div className="flex items-center gap-6">
              <a href={site.phone.main.href} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                <Phone className="size-3.5 text-champagne" aria-hidden />
                <span>
                  24/7 Emergency <strong className="font-semibold text-white">{site.phone.main.display}</strong>
                </span>
              </a>
              <a href={site.phone.teleConsultation.href} className="hidden items-center gap-2 transition-colors hover:text-white xl:inline-flex">
                Tele-consultation <strong className="font-semibold text-white">{site.phone.teleConsultation.display}</strong>
              </a>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-3.5 text-champagne" aria-hidden /> {site.hours}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <Link href="/doctors" className="transition-colors hover:text-white">
                Find a doctor
              </Link>
              <Link href="/contact" className="transition-colors hover:text-white">
                Directions
              </Link>
              <span className="flex items-center gap-3">
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Skyline Healthcare on Instagram" className="transition-colors hover:text-white">
                  <InstagramIcon className="size-4" />
                </a>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="Skyline Healthcare on YouTube" className="transition-colors hover:text-white">
                  <YoutubeIcon className="size-4" />
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Main row */}
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Skyline Healthcare — home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.href === "/departments" ? (
                  <li key={item.href} ref={deptRef} className="relative">
                    <button
                      type="button"
                      aria-expanded={deptOpen}
                      aria-controls="departments-menu"
                      onClick={() => setDeptOpen((v) => !v)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-[0.9rem] font-semibold transition-colors",
                        "hover:bg-teal-50 hover:text-teal-800",
                        isActive(item.href) && "bg-teal-50 text-teal-800",
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("size-4 transition-transform", deptOpen && "rotate-180")} aria-hidden />
                    </button>
                    <div
                      id="departments-menu"
                      hidden={!deptOpen}
                      className="absolute left-1/2 top-full mt-3 w-[min(46rem,90vw)] -translate-x-1/2 rounded-[1.75rem] border border-line bg-white p-3 text-navy-800 shadow-[0_30px_80px_-20px_rgba(16,47,67,0.35)]"
                    >
                      <div className="grid grid-cols-[1fr_15rem] gap-3">
                        <ul className="grid grid-cols-2 gap-1">
                          {departments.map((d) => (
                            <li key={d.slug}>
                              <Link
                                href={`/departments/${d.slug}`}
                                className="group flex h-full flex-col rounded-2xl px-4 py-3 transition-colors hover:bg-aqua"
                              >
                                <span className="font-display font-semibold">{d.name}</span>
                                <span className="mt-0.5 line-clamp-1 text-xs text-slate">{d.summary}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/departments"
                          className="group relative flex flex-col justify-end overflow-hidden rounded-2xl p-5 text-white"
                        >
                          <Image
                            src="/images/departments/paediatrics-neonatology-banner.webp"
                            alt=""
                            fill
                            sizes="320px"
                            className="object-cover object-[58%_30%] transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-navy-950/10" />
                          <span className="relative text-xs uppercase tracking-[0.2em] text-champagne">8 specialities</span>
                          <span className="relative mt-1 flex items-center gap-2 font-display text-lg font-semibold">
                            All departments <ArrowUpRight className="size-4" aria-hidden />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-4 py-2 font-display text-[0.9rem] font-semibold transition-colors",
                        "hover:bg-teal-50 hover:text-teal-800",
                        isActive(item.href) && "bg-teal-50 text-teal-800",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/appointment"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "hidden sm:inline-flex")}
            >
              Book appointment
            </Link>
            <a
              href={site.phone.main.href}
              aria-label={`Call Skyline Healthcare 24/7 on ${site.phone.main.display}`}
              className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden")}
            >
              <Phone />
            </a>
            <button
              ref={menuButton}
              type="button"
              className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {/* Mobile menu — a sibling of <header>, whose backdrop-filter would otherwise become the containing block of this fixed panel. */}
      {menuOpen && (
        <div
          ref={panel}
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-navy-900 text-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
            <ul className="hairline-list on-dark">
              <li data-menu-item="">
                <Link href="/" className="flex items-center justify-between py-4 font-display text-2xl font-semibold">
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href} data-menu-item="">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold"
                  >
                    {item.label}
                    <ArrowUpRight className="size-5 text-champagne" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div data-menu-item="" className="mt-8 grid gap-3">
              <Link href="/appointment" className={buttonVariants({ variant: "champagne", size: "lg" })}>
                Book an appointment
              </Link>
              <a href={site.phone.main.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
                <Phone /> 24/7 · {site.phone.main.display}
              </a>
            </div>
            <p data-menu-item="" className="mt-auto pt-10 text-sm leading-relaxed text-white/60">
              {site.address.full}
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
