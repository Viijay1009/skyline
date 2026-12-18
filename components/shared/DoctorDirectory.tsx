"use client";

import { useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { doctors } from "@/lib/data/doctors";
import { departments } from "@/lib/data/departments";
import { DoctorCard } from "./DoctorCard";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const ALL = "all";

/** Filterable doctor grid: by department chip and free-text search over name, role and interests. */
export function DoctorDirectory() {
  const [department, setDepartment] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const grid = useRef<HTMLUListElement>(null);

  const withDoctors = departments.filter((d) => doctors.some((doc) => doc.department === d.slug));

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((d) => {
      if (department !== ALL && d.department !== department) return false;
      if (!q) return true;
      const dept = departments.find((x) => x.slug === d.department)?.name ?? "";
      return [d.name, d.designation, dept, ...d.interests].some((v) => v.toLowerCase().includes(q));
    });
  }, [department, query]);

  useGSAP(
    () => {
      if (!grid.current || prefersReducedMotion()) return;
      gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05 });
    },
    { dependencies: [department, query], scope: grid },
  );

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by department" className="flex flex-wrap gap-2">
          {[{ slug: ALL, name: "All doctors" }, ...withDoctors].map((d) => (
            <button
              key={d.slug}
              type="button"
              aria-pressed={department === d.slug}
              onClick={() => setDepartment(d.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                department === d.slug ? "border-navy-800 bg-navy-800 text-white" : "border-line bg-white text-navy-800 hover:border-navy-800/40",
              )}
            >
              {d.name}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="doctor-search" className="sr-only">
            Search doctors
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate" aria-hidden />
          <input
            id="doctor-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or speciality"
            className="h-12 w-full rounded-full border border-line bg-white pl-11 pr-10 text-[0.95rem] focus-visible:border-teal-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/15"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-mist">
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-slate" aria-live="polite">
        Showing {results.length} of {doctors.length} doctors
      </p>

      {results.length > 0 ? (
        <ul ref={grid} className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((d, i) => (
            <li key={d.slug}>
              <DoctorCard doctor={d} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-[1.75rem] bg-white p-10 text-center">
          <p className="font-display text-xl font-semibold">No doctors match your search.</p>
          <button
            type="button"
            className="mt-4 font-semibold text-teal-700 underline"
            onClick={() => {
              setQuery("");
              setDepartment(ALL);
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
