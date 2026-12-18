"use client";

import { useEffect, useState } from "react";
import { Baby, HeartPulse, Phone, Smile, Stethoscope, Video } from "lucide-react";
import { roundTheClock, site } from "@/lib/data/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const groups = [
  { label: "Pregnant women", icon: HeartPulse },
  { label: "Sick newborns", icon: Baby },
  { label: "Children", icon: Smile },
  { label: "Gastrointestinal emergencies", icon: Stethoscope },
];

/** Labels on the 24-hour dial, midnight at the top. */
const MARKS = [
  { hour: 0, label: "12 am" },
  { hour: 6, label: "6 am" },
  { hour: 12, label: "12 pm" },
  { hour: 18, label: "6 pm" },
];

type Now = { minutes: number; label: string };

/** Current time in Kolathur (IST), whatever the visitor's own time zone. */
function kolathurNow(): Now {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const label = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());
  return { minutes: h * 60 + m, label };
}

/**
 * A 24-hour dial with every hour lit and a marker at the current time in Kolathur, so whatever
 * hour someone visits, the answer reads "open now". Before hydration it shows the dial alone.
 */
function OpenDial() {
  const [now, setNow] = useState<Now | null>(null);

  useEffect(() => {
    const tick = () => setNow(kolathurNow());
    const first = requestAnimationFrame(tick);
    const id = window.setInterval(tick, 30_000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);

  const angle = now ? (now.minutes / 1440) * 360 : 0;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem]">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 size-full">
        <circle cx="100" cy="100" r="92" className="fill-white/[0.04] stroke-white/10" strokeWidth="0.75" />
        {Array.from({ length: 96 }, (_, i) => {
          const hourly = i % 4 === 0;
          const major = i % 24 === 0;
          return (
            <line
              key={i}
              x1="100"
              y1="12"
              x2="100"
              y2={major ? 24 : hourly ? 20 : 16}
              transform={`rotate(${i * 3.75} 100 100)`}
              strokeLinecap="round"
              strokeWidth={major ? 2 : hourly ? 1.4 : 0.6}
              className={hourly ? "stroke-teal-300" : "stroke-white/25"}
            />
          );
        })}
        {MARKS.map(({ hour, label }) => {
          const a = ((hour / 24) * 360 - 90) * (Math.PI / 180);
          return (
            <text
              key={hour}
              x={100 + Math.cos(a) * 66}
              y={100 + Math.sin(a) * 66 + 2.5}
              textAnchor="middle"
              className="fill-white/55 font-display text-[7px] font-semibold"
            >
              {label}
            </text>
          );
        })}
        {now && (
          // The hour just gone, lit in gold up to the marker.
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={360}
            strokeDasharray="15 345"
            transform={`rotate(${angle - 90 - 15} 100 100)`}
            className="stroke-champagne/60"
          />
        )}
        {now && (
          <g transform={`rotate(${angle} 100 100)`}>
            <circle cx="100" cy="18" r="6" className="fill-champagne/25 motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]" />
            <circle cx="100" cy="18" r="4" className="fill-champagne" />
          </g>
        )}
              </svg>

      <div className="absolute inset-[30%] flex flex-col items-center justify-center text-center">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-200">
          <span aria-hidden className="size-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.2)]" />
          Open now
        </p>
        <p className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl" aria-live="off">
          {now ? now.label : "24/7"}
        </p>
        <p className="mt-1 text-xs text-white/60">{now ? "in Kolathur, Chennai" : "every hour, every day"}</p>
      </div>
    </div>
  );
}

/** 24/7 care: who the service covers, a live "open now" dial, and the numbers to call. */
export function CareAroundTheClock() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-teal-950 py-24 text-white md:py-32" aria-labelledby="care-heading">
      <div aria-hidden className="hero-field absolute inset-0 -z-10">
        <div className="monitor-grid absolute inset-0" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <ScrollReveal as="p" className="eyebrow mb-5" y={16}>
            Round-the-clock care
          </ScrollReveal>
          <div id="care-heading">
            <TextReveal as="h2" className="display-lg max-w-[14ch]" accentClassName="accent-serif text-champagne" text="There when you *need us most.*" />
          </div>
          <ScrollReveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-white/80" y={20}>
            {roundTheClock}
          </ScrollReveal>

          <ScrollReveal y={20} className="mt-10">
            <h3 className="font-display text-base font-semibold text-white">Emergency care, day and night, for</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {groups.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-[0.95rem] leading-snug sm:p-4">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-700/50 text-teal-100">
                    <Icon className="size-5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-6">
          <OpenDial />
          <div className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-[1.25fr_1fr]">
            <a
              href={site.phone.main.href}
              className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-4 pr-5 text-navy-800 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] transition-colors hover:bg-champagne-soft"
            >
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-teal-700 text-white">
                <Phone className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-teal-700">Emergency &amp; admissions</span>
                <span className="block font-display text-xl font-bold tracking-tight sm:text-2xl">{site.phone.main.display}</span>
              </span>
            </a>
            <a
              href={site.phone.teleConsultation.href}
              className="group flex items-center gap-4 rounded-[1.5rem] border border-white/20 p-4 pr-5 transition-colors hover:bg-white/10"
            >
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-champagne">
                <Video className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-champagne">Tele-consultation</span>
                <span className="block font-display text-lg font-bold tracking-tight">{site.phone.teleConsultation.display}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
