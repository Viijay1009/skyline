import "server-only";
import { site } from "@/lib/data/site";
import { getDepartment } from "@/lib/data/departments";
import { getDoctor } from "@/lib/data/doctors";
import { NO_PREFERENCE, NOT_SURE, type AppointmentRequest } from "@/lib/validations/appointment";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"'`=/]/g, (c) => `&#${c.charCodeAt(0)};`);

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

function describe(data: AppointmentRequest) {
  const department = data.department === NOT_SURE ? "Not sure — please advise" : getDepartment(data.department)?.name ?? "—";
  const doctor = data.doctor === NO_PREFERENCE ? "No preference" : getDoctor(data.doctor)?.name ?? "—";
  return [
    ["Patient name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "Not provided"],
    ["Department", department],
    ["Preferred doctor", doctor],
    ["Reason for visit", data.reason],
    ["Preferred date", formatDate(data.preferredDate)],
    ["Preferred time", data.preferredTime],
  ] as const;
}

const shell = (title: string, inner: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#F6F9FA;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#102F43;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F9FA;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #E2ECEF;">
<tr><td style="background:#102F43;padding:28px 32px;">
<div style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#D5B879;">Skyline Healthcare · Infinite Care</div>
<div style="font-size:22px;font-weight:700;color:#ffffff;margin-top:6px;">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="padding:28px 32px;">${inner}</td></tr>
<tr><td style="padding:20px 32px;background:#E6F5F3;font-size:12px;line-height:1.6;color:#41566A;">
${escapeHtml(site.name)} · ${escapeHtml(site.address.full)}<br>Phone ${escapeHtml(site.phone.main.display)} · ${escapeHtml(site.email)}
</td></tr>
</table></td></tr></table></body></html>`;

export function hospitalNotification(data: AppointmentRequest, reference: string) {
  const rows = describe(data)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #EEF3F5;font-size:13px;color:#64748B;width:42%;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:10px 0;border-bottom:1px solid #EEF3F5;font-size:15px;font-weight:600;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const message = data.message
    ? `<div style="margin-top:20px;font-size:13px;color:#64748B;">Message from patient</div><div style="margin-top:6px;padding:16px;border-radius:12px;background:#F6F9FA;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</div>`
    : "";
  const inner = `
<p style="margin:0 0 6px;font-size:15px;line-height:1.6;">A new appointment enquiry was submitted on the website. <strong>It is not confirmed</strong> — please check availability and contact the patient.</p>
<p style="margin:0 0 18px;font-size:13px;color:#64748B;">Reference <strong style="color:#087F83;">${escapeHtml(reference)}</strong></p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>${message}
<p style="margin:24px 0 0;"><a href="tel:${escapeHtml(data.phone)}" style="display:inline-block;background:#087F83;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600;font-size:14px;">Call ${escapeHtml(data.name)}</a></p>`;

  const text = [
    "New appointment enquiry (NOT confirmed — please contact the patient)",
    `Reference: ${reference}`,
    "",
    ...describe(data).map(([label, value]) => `${label}: ${value}`),
    "",
    data.message ? `Message:\n${data.message}` : "",
  ].join("\n");

  return {
    subject: `Appointment enquiry ${reference} — ${data.name}`,
    html: shell("New appointment enquiry", inner),
    text,
  };
}

/** Optional acknowledgement to the patient. Contains no free text from the form beyond the first name. */
export function patientAcknowledgement(data: AppointmentRequest, reference: string) {
  const firstName = data.name.split(" ")[0];
  const inner = `
<p style="margin:0 0 14px;font-size:16px;line-height:1.6;">Dear ${escapeHtml(firstName)},</p>
<p style="margin:0 0 14px;font-size:15px;line-height:1.7;">Thank you for contacting Skyline Healthcare. We have received your appointment enquiry (reference <strong style="color:#087F83;">${escapeHtml(reference)}</strong>).</p>
<p style="margin:0 0 14px;font-size:15px;line-height:1.7;">This is <strong>not yet a confirmed appointment</strong>. Our team will check the doctor’s availability and call you to confirm a time.</p>
<p style="margin:0;font-size:15px;line-height:1.7;">If you need care urgently, please call us on <a href="${site.phone.main.href}" style="color:#087F83;">${escapeHtml(site.phone.main.display)}</a> — we are open 24 hours.</p>`;
  return {
    subject: `We have received your enquiry (${reference}) — Skyline Healthcare`,
    html: shell("Enquiry received", inner),
    text: `Dear ${firstName},\n\nThank you for contacting Skyline Healthcare. We have received your appointment enquiry (reference ${reference}).\n\nThis is not yet a confirmed appointment. Our team will check the doctor's availability and call you to confirm a time.\n\nIf you need care urgently, please call ${site.phone.main.display} — we are open 24 hours.\n\nSkyline Healthcare\n${site.address.full}`,
  };
}
