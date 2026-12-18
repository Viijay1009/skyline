# Security Checklist

## Appointment API (`app/api/appointments/route.ts`)

| Control | Implementation | Status |
| --- | --- | --- |
| Shared validation | One Zod schema (`lib/validations/appointment.ts`) used by the form (React Hook Form resolver) **and** re-run on the server | ✅ |
| Input sanitisation | Unicode NFKC normalisation; control, zero-width and bidi-override characters stripped; whitespace collapsed; strict name/phone formats; enum-only department/doctor/reason/time; date must be today to +6 months (IST); doctor must belong to the chosen department | ✅ |
| Output encoding | Every value HTML-escaped in the email template. JSON-LD escapes `<`. No user input is used in email headers except a validated email as `Reply-To`. | ✅ |
| Origin validation | `Origin` (or `Referer`) must equal the request's own origin or `NEXT_PUBLIC_SITE_URL`; otherwise 403 | ✅ |
| Content type and size | Only `application/json` (415); body read through a streaming 8 KB cap (413) that does not trust `Content-Length` | ✅ |
| Rate limiting | Upstash Redis sliding window, 5 requests per 10 minutes per client. The IP is SHA-256 hashed with `RATE_LIMIT_SALT` before use. Falls back to an in-memory limiter (logged) if Upstash is missing or unreachable. 429 with `Retry-After`. | ✅ (configure Upstash in production) |
| Bot protection | Hidden honeypot field plus a minimum fill time of 2.5 s. Bots get a fake success and no email is sent. | ✅ |
| Error handling | Generic messages to the client; details only in server logs. Missing SMTP config → 503 with the hospital's phone number. | ✅ |
| Secrets | SMTP and Upstash credentials are read only in `server-only` modules; nothing is prefixed `NEXT_PUBLIC_` except the site URL | ✅ |
| SMTP transport | `requireTLS` for STARTTLS (port 587), TLS ≥ 1.2, connection timeouts. `SMTP_REQUIRE_TLS=false` exists **only** for the local sink. | ✅ |
| No false confirmation | Response, UI and emails all state that the enquiry is received and **not yet confirmed** | ✅ |
| Methods | `GET` → 405 | ✅ |
| Patient acknowledgement email | Off by default (`SEND_PATIENT_ACKNOWLEDGEMENT`). When on, it contains no free text from the form except the first name, which limits abuse as a spam relay. | ✅ |

## HTTP headers (`next.config.ts`)

Content-Security-Policy (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`, only the Google Maps frame allowed), Strict-Transport-Security (2 years, preload), X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (camera, microphone, geolocation, payment, usb disabled), Cross-Origin-Opener-Policy same-origin, and `X-Powered-By` removed.

Note: `script-src` includes `'unsafe-inline'`. Next.js inlines hydration scripts, and a nonce-based CSP would force every page to render dynamically, which removes static prerendering. This is a deliberate trade-off. Revisit it if the site later adds user-generated content.

## Other

- `next/image` is restricted to local paths (`images.localPatterns`) and an explicit `qualities` allowlist (blocks optimiser abuse).
- No cookies are set, no third-party scripts are loaded, and there is no analytics. Fonts are self-hosted.
- External links use `rel="noopener noreferrer"`.
- `robots.txt` disallows `/api/`.
- `npm audit`: 0 vulnerabilities at install time.

## Before launch (hospital / ops)

- [ ] Create an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` in Vercel
- [ ] Use a transactional SMTP provider with SPF, DKIM and DMARC configured for the `SMTP_FROM` domain. Do not use a personal Gmail password; if using Google Workspace, use an app password.
- [ ] Set a random `RATE_LIMIT_SALT`
- [ ] Have a lawyer review the Privacy Policy and Terms (DPDP Act 2023)
- [ ] Confirm consent for people visible in the facility video and testimonials
- [ ] Restrict who receives `HOSPITAL_NOTIFICATION_EMAIL` (it contains patient contact data)
