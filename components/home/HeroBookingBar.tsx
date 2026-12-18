"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Stethoscope, UserRound } from "lucide-react";
import { departments } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { NOT_SURE } from "@/lib/validations/appointment";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full appearance-none rounded-xl border border-line bg-white pl-11 pr-4 text-[0.95rem] text-ink transition-colors hover:border-navy-800/30 focus-visible:border-teal-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/15";

/**
 * First step of booking from the hero: choose a department, optionally a doctor and a date, then
 * continue to the full enquiry form with those filled in. A plain GET form, so it works before
 * (and without) JavaScript; the doctor list narrows to the chosen department once hydrated.
 */
export function HeroBookingBar({ className }: { className?: string }) {
  const [department, setDepartment] = useState("");
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      setMinDate(d.toISOString().slice(0, 10));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const doctorOptions = useMemo(
    () => (!department || department === NOT_SURE ? doctors : doctors.filter((d) => d.department === department)),
    [department],
  );

  return (
    <form
      action="/appointment"
      method="get"
      aria-labelledby="hero-booking-title"
      className={cn(
        "rounded-[1.5rem] border border-white/70 bg-white/95 p-5 shadow-[0_30px_80px_-30px_rgba(16,47,67,0.45)] backdrop-blur-xl sm:p-6",
        className,
      )}
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_repeat(3,minmax(0,1fr))_auto] xl:items-end">
        <div className="xl:self-center xl:pr-2">
          <h2 id="hero-booking-title" className="font-display text-lg font-bold tracking-tight text-navy-800 sm:text-xl">
            Book an appointment
          </h2>
          <p className="mt-1 text-sm leading-snug text-slate">Pick a speciality; our team calls you to confirm the time.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 xl:contents">
          <div>
            <label htmlFor="hero-department" className="mb-1.5 block text-sm font-semibold text-navy-800">
              Department
            </label>
            <div className="relative">
              <Stethoscope aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-teal-700" />
              <select
                id="hero-department"
                name="department"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className={field}
              >
                <option value="" disabled>
                  Choose a department
                </option>
                {departments.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
                <option value={NOT_SURE}>Not sure — please advise</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="hero-doctor" className="mb-1.5 block text-sm font-semibold text-navy-800">
              Doctor <span className="font-normal text-slate">(optional)</span>
            </label>
            <div className="relative">
              <UserRound aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-teal-700" />
              <select id="hero-doctor" name="doctor" defaultValue="" className={field}>
                <option value="">Any available doctor</option>
                {doctorOptions.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="hero-date" className="mb-1.5 block text-sm font-semibold text-navy-800">
              Preferred date <span className="font-normal text-slate">(optional)</span>
            </label>
            <div className="relative">
              <CalendarDays aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-teal-700" />
              <input id="hero-date" name="date" type="date" min={minDate} className={field} />
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full xl:w-auto">
          Continue to book
        </Button>
      </div>
    </form>
  );
}
