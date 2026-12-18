import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  requireTls: boolean;
  user: string;
  password: string;
  from: string;
  notify: string;
};

export class MailConfigError extends Error {}

function readConfig(): SmtpConfig {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, HOSPITAL_NOTIFICATION_EMAIL } =
    process.env;
  const missing = Object.entries({ SMTP_HOST, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, HOSPITAL_NOTIFICATION_EMAIL })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) throw new MailConfigError(`Missing SMTP configuration: ${missing.join(", ")}`);

  const port = Number(SMTP_PORT ?? 587);
  return {
    host: SMTP_HOST!,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    // STARTTLS is required unless explicitly disabled (only for a local test SMTP sink).
    requireTls: process.env.SMTP_REQUIRE_TLS !== "false",
    user: SMTP_USER!,
    password: SMTP_PASSWORD!,
    from: SMTP_FROM!,
    notify: HOSPITAL_NOTIFICATION_EMAIL!,
  };
}

let cached: { transporter: Transporter; config: SmtpConfig } | null = null;

function getTransport() {
  if (cached) return cached;
  const config = readConfig();
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.password },
    // Refuse to send credentials over an unencrypted connection.
    requireTLS: !config.secure && config.requireTls,
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  cached = { transporter, config };
  return cached;
}

export type OutgoingMail = {
  to?: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
};

/** Sends a message; `to` defaults to the hospital notification inbox. */
export async function sendMail(mail: OutgoingMail) {
  const { transporter, config } = getTransport();
  await transporter.sendMail({
    from: config.from,
    to: mail.to ?? config.notify,
    replyTo: mail.replyTo,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
  });
}
