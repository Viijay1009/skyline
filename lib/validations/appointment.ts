import { z } from "zod";
import { departmentSlugs } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";

export const visitReasons = [
  "New consultation",
  "Follow-up appointment",
  "Pregnancy / antenatal care",
  "Newborn or child health",
  "Vaccination",
  "General check-up",
  "Blood test / laboratory work",
  "Surgical opinion",
  "Other",
] as const;

export const timeSlots = [
  "Morning (8 am – 12 pm)",
  "Afternoon (12 pm – 4 pm)",
  "Evening (4 pm – 8 pm)",
  "Any time",
] as const;

export const NOT_SURE = "not-sure";
export const NO_PREFERENCE = "no-preference";

const doctorSlugs = doctors.map((d) => d.slug);

// Control characters (except tab/newline), zero-width and bidi-override code points.
const isInvisible = (code: number) =>
  (code <= 0x1f && code !== 0x09 && code !== 0x0a && code !== 0x0d) ||
  code === 0x7f ||
  (code >= 0x200b && code <= 0x200f) ||
  (code >= 0x2028 && code <= 0x202e) ||
  (code >= 0x2060 && code <= 0x206f);

// Strip control characters (keeps \n and \t for the message) and collapse surrounding whitespace.
const clean = (value: string) =>
  value
    .normalize("NFKC")
    .split("")
    .filter((ch) => !isInvisible(ch.charCodeAt(0)))
    .join("")
    .trim();

const singleLine = (value: string) => clean(value).replace(/\s+/g, " ");

const todayISO = () => {
  // Hospital time zone (IST) so "today" matches what the patient sees.
  const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
};

export const appointmentSchema = z
  .object({
    name: z
      .string()
      .transform(singleLine)
      .pipe(
        z
          .string()
          .min(2, "Please enter the patient’s full name.")
          .max(80, "Name is too long.")
          .regex(/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u, "Use letters, spaces, apostrophes, dots or hyphens only."),
      ),
    phone: z
      .string()
      .transform((v) => singleLine(v).replace(/[\s()-]/g, ""))
      .pipe(z.string().regex(/^(\+?91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number.")),
    email: z
      .string()
      .transform(singleLine)
      .pipe(z.union([z.literal(""), z.email("Enter a valid email address.").max(120)])),
    department: z.enum([...departmentSlugs, NOT_SURE], { error: "Please choose a department." }),
    doctor: z.enum([NO_PREFERENCE, ...doctorSlugs], { error: "Please choose a doctor." }),
    reason: z.enum(visitReasons, { error: "Please choose a reason for your visit." }),
    preferredDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a preferred date.")
      .refine((v) => v >= todayISO(), "Choose today or a future date.")
      .refine((v) => {
        const max = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        return v <= max;
      }, "Choose a date within the next six months."),
    preferredTime: z.enum(timeSlots, { error: "Choose a preferred time." }),
    message: z
      .string()
      .transform(clean)
      .pipe(z.string().max(1000, "Please keep the message under 1000 characters.")),
    consent: z.literal(true, { error: "Please agree to the privacy policy so we can contact you." }),
    /** Honeypot: humans never see or fill this field. */
    website: z.string().max(200).optional(),
    /** Milliseconds since the form was rendered; very fast submissions are treated as bots. */
    elapsedMs: z.number().int().nonnegative().optional(),
  })
  .refine(
    (data) =>
      data.doctor === NO_PREFERENCE ||
      data.department === NOT_SURE ||
      doctors.find((d) => d.slug === data.doctor)?.department === data.department,
    { path: ["doctor"], message: "This doctor is not part of the selected department." },
  );

/** Values as typed in the form (before transforms). */
export type AppointmentFormValues = z.input<typeof appointmentSchema>;
/** Values after validation and sanitisation. */
export type AppointmentRequest = z.output<typeof appointmentSchema>;

export type AppointmentResponse =
  | { ok: true; reference: string; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };
