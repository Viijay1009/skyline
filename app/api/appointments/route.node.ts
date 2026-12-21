import { NextResponse } from "next/server";
import { appointmentSchema, type AppointmentResponse } from "@/lib/validations/appointment";
import { hospitalNotification, patientAcknowledgement } from "@/lib/mail/templates";
import { MailConfigError, sendMail } from "@/lib/mail/mailer";
import { hashIdentifier, limitAppointment } from "@/lib/security/rate-limit";
import { clientIp, isAllowedOrigin, PayloadTooLargeError, readLimitedText } from "@/lib/security/request";
import { site } from "@/lib/data/site";

const MAX_BODY_BYTES = 8 * 1024;
const MIN_FILL_TIME_MS = 2500;

const json = (body: AppointmentResponse, status: number, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const RECEIVED_MESSAGE =
  "Thank you — your enquiry has been received. This is not yet a confirmed appointment: our team will check availability and call you to confirm.";

function newReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `SKY-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return json({ ok: false, message: "This request could not be verified. Please submit the form from our website." }, 403);
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, message: "Unsupported request format." }, 415);
  }

  const ip = clientIp(request);
  const limit = await limitAppointment(await hashIdentifier(ip));
  if (!limit.success) {
    const retryAfter = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return json(
      {
        ok: false,
        message: `You have sent several enquiries in a short time. Please try again later or call us on ${site.phone.main.display}.`,
      },
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  let payload: unknown;
  try {
    payload = JSON.parse(await readLimitedText(request, MAX_BODY_BYTES));
  } catch (error) {
    if (error instanceof PayloadTooLargeError) return json({ ok: false, message: "The enquiry is too large." }, 413);
    return json({ ok: false, message: "The enquiry could not be read. Please try again." }, 400);
  }

  const parsed = appointmentSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      (fieldErrors[key] ??= []).push(issue.message);
    }
    return json({ ok: false, message: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  const data = parsed.data;
  const reference = newReference();

  // Bots: honeypot filled or form submitted implausibly fast. Respond as if successful so they learn nothing.
  if (data.website || (data.elapsedMs !== undefined && data.elapsedMs < MIN_FILL_TIME_MS)) {
    return json({ ok: true, reference, message: RECEIVED_MESSAGE }, 200);
  }

  try {
    await sendMail({ ...hospitalNotification(data, reference), replyTo: data.email || undefined });
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error("[appointments] Email is not configured:", error.message);
    } else {
      console.error("[appointments] Failed to send notification", { reference, error: (error as Error).message });
    }
    return json(
      {
        ok: false,
        message: `We could not send your enquiry right now. Please call us on ${site.phone.main.display} — we are open 24 hours.`,
      },
      503,
    );
  }

  if (data.email && process.env.SEND_PATIENT_ACKNOWLEDGEMENT === "true") {
    try {
      await sendMail({ ...patientAcknowledgement(data, reference), to: data.email });
    } catch (error) {
      // The hospital already has the enquiry; a failed acknowledgement must not fail the request.
      console.error("[appointments] Acknowledgement failed", { reference, error: (error as Error).message });
    }
  }

  return json({ ok: true, reference, message: RECEIVED_MESSAGE }, 200);
}

export function GET() {
  return json({ ok: false, message: "Method not allowed." }, 405, { Allow: "POST" });
}
