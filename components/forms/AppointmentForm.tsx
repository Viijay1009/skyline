"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { CalendarCheck, CircleAlert, LoaderCircle, Phone, ShieldCheck } from "lucide-react";
import {
  appointmentSchema,
  NO_PREFERENCE,
  NOT_SURE,
  timeSlots,
  visitReasons,
  type AppointmentFormValues,
  type AppointmentRequest,
  type AppointmentResponse,
} from "@/lib/validations/appointment";
import { departments, isDepartmentSlug } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { site } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/form-controls";
import { cn } from "@/lib/utils";

/** Node build: the Next.js API route. Static (Hostinger) build: the PHP handler beside the HTML. */
const APPOINTMENT_ENDPOINT = process.env.NEXT_PUBLIC_APPOINTMENT_ENDPOINT || "/api/appointments";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; reference: string; message: string }
  | { state: "error"; message: string };

const localToday = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/**
 * Appointment enquiry. Department, doctor and preferred date can be pre-filled from the URL
 * (`?department=`, `?doctor=`, `?date=`), as the home hero's booking bar does. `idPrefix`
 * keeps field ids unique if two forms ever share a page.
 */
export function AppointmentForm({
  className,
  compact = false,
  idPrefix = "",
}: {
  className?: string;
  compact?: boolean;
  idPrefix?: string;
}) {
  const fid = (name: string) => `${idPrefix}${name}`;
  const mountedAt = useRef(0);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [minDate, setMinDate] = useState<string>();
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    reset,
    getValues,
    formState: { errors },
  } = useForm<AppointmentFormValues, unknown, AppointmentRequest>({
    resolver: zodResolver(appointmentSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      department: undefined,
      doctor: NO_PREFERENCE,
      reason: undefined,
      preferredDate: "",
      preferredTime: undefined,
      message: "",
      consent: undefined,
      website: "",
    },
  });

  // Client-only values: the visitor's date, and a department/doctor passed in the URL.
  useEffect(() => {
    mountedAt.current = Date.now();
    const id = requestAnimationFrame(() => setMinDate(localToday()));
    const params = new URLSearchParams(window.location.search);
    const dept = params.get("department");
    const doc = params.get("doctor");
    const doctor = doctors.find((d) => d.slug === doc);
    const date = params.get("date");
    if (date && /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= localToday()) setValue("preferredDate", date);
    if (doctor) {
      setValue("department", doctor.department);
      setValue("doctor", doctor.slug);
    } else if (dept && isDepartmentSlug(dept)) {
      setValue("department", dept);
    }
    return () => cancelAnimationFrame(id);
  }, [setValue]);

  const department = useWatch({ control, name: "department" });
  const doctorOptions = useMemo(() => {
    if (!department || department === NOT_SURE) return doctors;
    return doctors.filter((d) => d.department === department);
  }, [department]);

  // Clear a doctor that no longer belongs to the chosen department.
  useEffect(() => {
    const current = getValues("doctor");
    if (current !== NO_PREFERENCE && !doctorOptions.some((d) => d.slug === current)) setValue("doctor", NO_PREFERENCE);
  }, [doctorOptions, getValues, setValue]);

  const onSubmit = async (values: AppointmentRequest) => {
    setStatus({ state: "submitting" });
    try {
      const res = await fetch(APPOINTMENT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - mountedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as AppointmentResponse | null;
      if (res.ok && data?.ok) {
        setStatus({ state: "success", reference: data.reference, message: data.message });
        reset();
      } else {
        if (data && !data.ok && data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (field in values) setError(field as keyof AppointmentFormValues, { message: messages[0] });
          }
        }
        setStatus({
          state: "error",
          message: data?.message ?? `Something went wrong. Please call us on ${site.phone.main.display}.`,
        });
      }
    } catch {
      setStatus({ state: "error", message: `We could not reach the server. Please check your connection or call ${site.phone.main.display}.` });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (status.state === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className={cn("rounded-[2rem] bg-white p-8 text-center md:p-12", className)}>
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-aqua text-teal-700">
          <CalendarCheck className="size-8" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-3xl font-semibold">Enquiry received</h3>
        <p className="mt-2 text-sm text-slate">
          Reference <strong className="font-semibold text-teal-700">{status.reference}</strong>
        </p>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-slate">{status.message}</p>
        <p className="mx-auto mt-6 max-w-md rounded-2xl bg-mist p-4 text-sm leading-relaxed text-navy-800">
          Need care urgently? Call <a className="font-semibold text-teal-700 underline" href={site.phone.main.href}>{site.phone.main.display}</a> — we are open 24 hours.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus({ state: "idle" })}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const describedBy = (field: string, hint?: boolean) =>
    [errors[field as keyof AppointmentFormValues] ? fid(`${field}-error`) : null, hint ? fid(`${field}-hint`) : null].filter(Boolean).join(" ") || undefined;

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      className={cn("relative rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-55px_rgba(16,47,67,0.55)] sm:p-8 md:p-10", className)}
      aria-describedby={fid("appointment-note")}
    >
      <div className={cn("grid gap-x-5 gap-y-6", compact ? "sm:grid-cols-2" : "md:grid-cols-2")}>
        <div className="sm:col-span-2 md:col-span-1">
          <Label htmlFor={fid("name")}>Patient name *</Label>
          <Input id={fid("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy("name")} {...register("name")} />
          <FieldError id={fid("name-error")} message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor={fid("phone")}>Phone *</Label>
          <Input id={fid("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} {...register("phone")} />
          <FieldError id={fid("phone-error")} message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor={fid("email")}>
            Email <span className="font-normal text-slate">(optional)</span>
          </Label>
          <Input id={fid("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} {...register("email")} />
          <FieldError id={fid("email-error")} message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor={fid("department")}>Department *</Label>
          <Select id={fid("department")} defaultValue="" aria-invalid={!!errors.department} aria-describedby={describedBy("department")} {...register("department")}>
            <option value="" disabled>
              Choose a department
            </option>
            {departments.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
            <option value={NOT_SURE}>Not sure — please advise</option>
          </Select>
          <FieldError id={fid("department-error")} message={errors.department?.message} />
        </div>
        <div>
          <Label htmlFor={fid("doctor")}>Preferred doctor</Label>
          <Select id={fid("doctor")} aria-invalid={!!errors.doctor} aria-describedby={describedBy("doctor", true)} {...register("doctor")}>
            <option value={NO_PREFERENCE}>No preference</option>
            {doctorOptions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </Select>
          <p id={fid("doctor-hint")} className="mt-1.5 text-xs text-slate">
            {department && department !== NOT_SURE && doctorOptions.length === 0
              ? "Our team will arrange the appropriate specialist for you."
              : "We will try to match your preference, subject to availability."}
          </p>
          <FieldError id={fid("doctor-error")} message={errors.doctor?.message} />
        </div>
        <div>
          <Label htmlFor={fid("reason")}>Reason for visit *</Label>
          <Select id={fid("reason")} defaultValue="" aria-invalid={!!errors.reason} aria-describedby={describedBy("reason")} {...register("reason")}>
            <option value="" disabled>
              Choose a reason
            </option>
            {visitReasons.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
          <FieldError id={fid("reason-error")} message={errors.reason?.message} />
        </div>
        <div>
          <Label htmlFor={fid("preferredDate")}>Preferred date *</Label>
          <Input id={fid("preferredDate")} type="date" min={minDate} aria-invalid={!!errors.preferredDate} aria-describedby={describedBy("preferredDate")} {...register("preferredDate")} />
          <FieldError id={fid("preferredDate-error")} message={errors.preferredDate?.message} />
        </div>
        <div className="sm:col-span-2 md:col-span-2">
          <fieldset aria-describedby={describedBy("preferredTime")}>
            <legend className="mb-2 block text-sm font-semibold text-navy-800">Preferred time *</legend>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {timeSlots.map((slot) => (
                <label
                  key={slot}
                  className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-line px-4 py-3 text-sm transition has-[:checked]:border-teal-700 has-[:checked]:bg-aqua has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal-700/20"
                >
                  <input type="radio" value={slot} className="size-4 accent-teal-700" {...register("preferredTime")} />
                  {slot}
                </label>
              ))}
            </div>
          </fieldset>
          <FieldError id={fid("preferredTime-error")} message={errors.preferredTime?.message} />
        </div>
        <div className="sm:col-span-2 md:col-span-2">
          <Label htmlFor={fid("message")}>
            Message <span className="font-normal text-slate">(optional)</span>
          </Label>
          <Textarea id={fid("message")} maxLength={1000} placeholder="Anything we should know before we call you?" aria-invalid={!!errors.message} aria-describedby={describedBy("message")} {...register("message")} />
          <FieldError id={fid("message-error")} message={errors.message?.message} />
        </div>

        {/* Honeypot — hidden from people and assistive technology. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={fid("website")}>Website</label>
          <input id={fid("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="sm:col-span-2 md:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate">
            <input type="checkbox" className="mt-1 size-4 shrink-0 accent-teal-700" aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} {...register("consent")} />
            <span>
              I agree that Skyline Healthcare may use these details to contact me about this enquiry, as described in the{" "}
              <Link href="/privacy-policy" className="font-semibold text-teal-700 underline underline-offset-2">
                privacy policy
              </Link>
              . *
            </span>
          </label>
          <FieldError id={fid("consent-error")} message={errors.consent?.message} />
        </div>
      </div>

      {status.state === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>{status.message}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id={fid("appointment-note")} className="flex max-w-sm gap-2 text-xs leading-relaxed text-slate">
          <ShieldCheck className="size-4 shrink-0 text-teal-700" aria-hidden />
          This is an enquiry, not a confirmed booking. Our team will call you to confirm availability.
        </p>
        <Button type="submit" size="lg" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate">
        <Phone className="size-3.5" aria-hidden /> Emergency? Do not wait for a call back — phone {site.phone.main.display} (24/7).
      </p>
    </form>
  );
}
