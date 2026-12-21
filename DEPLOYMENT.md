# Deployment (Vercel)

Next.js 16 App Router, so no `vercel.json` is needed: Next handles every route, including deep links like `/doctors/dr-manoj`.

## 1. Project

1. Push the repository to GitHub and import it in Vercel (Framework preset: **Next.js**; defaults for build and output).
2. Node.js 20+ (Vercel default is fine).
3. **Hobby plan caveat:** if the repo is private and commits are authored by someone other than the Vercel project owner, Hobby can silently block deployments. Make sure the commit author has access, or use a Pro team.

## 2. Environment variables (Production + Preview)

See `.env.example`. Required:

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://skylinehealthcare.in` (no trailing slash) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | `smtp.your-provider.com` / `587` / `false` |
| `SMTP_USER` / `SMTP_PASSWORD` | provider credentials |
| `SMTP_FROM` | `Skyline Healthcare Website <noreply@skylinehealthcare.in>` |
| `HOSPITAL_NOTIFICATION_EMAIL` | the appointments inbox |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | from the Upstash console (or the Vercel Marketplace integration) |

Optional: `RATE_LIMIT_SALT`, `SEND_PATIENT_ACKNOWLEDGEMENT=true`.

Without SMTP variables the site still builds and runs. The form then returns a friendly "please call us" message (503), and the problem is logged.

## 3. Domain

Add `skylinehealthcare.in` and `www` in Vercel → Domains and point DNS as instructed. Keep one canonical host (redirect `www` → apex or the reverse) and match `NEXT_PUBLIC_SITE_URL` to it.

The old WordPress URLs (`/about-us/`, `/services/<slug>/`, `/doctor/<slug>/`, blog posts) permanently redirect to the new routes (`next.config.ts`). After go-live, submit `https://skylinehealthcare.in/sitemap.xml` in Google Search Console.

## 4. Verify after every deploy

Do not call a deploy done because the home page loads. Request deep links directly and expect 200:

```bash
SITE=https://skylinehealthcare.in
for p in / /about /departments /departments/paediatrics-neonatology /doctors /doctors/dr-asvatha-v-c /facilities /blogs /contact /appointment /sitemap.xml; do
  printf "%-45s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' $SITE$p)"
done
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" $SITE/about-us/      # expect 308 → /about
curl -s -o /dev/null -w "%{http_code}\n" -X POST $SITE/api/appointments          # expect 403 (no Origin)
```

If a page still looks old, check that the deployment contains the latest commit (Vercel → Deployments, and compare the commit SHA) before changing config.

Then submit one real enquiry from the live site and confirm it arrives in the hospital inbox.

## 5. Performance notes

- The facility film (8.9 MB) is a static asset served from the CDN with `Cache-Control: immutable`. It has `preload="none"` and only downloads when its section scrolls into view; the hero has no images or video, so its largest paint is the headline text.
- All pages are statically prerendered. Only `/api/appointments` runs as a function.

## Any Node.js host (cPanel Node app, VPS, Docker)

`next.config.ts` sets `output: "standalone"`, so `npm run build` also produces a self-contained server in `.next/standalone`. Vercel ignores this and deploys as usual.

To package it:

```bash
npm run build
rm -rf dist && mkdir -p dist/skyline-site/.next
cp -r .next/standalone/. dist/skyline-site/
cp -r .next/static dist/skyline-site/.next/static
cp -r public dist/skyline-site/public
cp .env.example dist/skyline-site/
# Windows: use the built-in tar so the hidden .next folder and forward-slash paths are kept
tar -a -c -f dist/skyline-site-build.zip -C dist skyline-site
```

On the server (Node.js 20+): unzip, create `.env` from `.env.example`, then `node server.js` (port 3000, or `PORT=…`). Keep it running with pm2 or the host's Node.js app manager, behind HTTPS. Do not use PowerShell's `Compress-Archive`: it drops the `.next` folder.

## Hostinger (static HTML, no Node.js)

`npm run build:hostinger` builds plain HTML into `dist/skyline-hostinger/` and zips it as `dist/skyline-hostinger.zip` (`scripts/build-hostinger.mjs`). Upload and extract it in `public_html`; `HOW-TO-UPLOAD.txt` inside the zip has the steps.

How the static build differs from the Node build (switched by `STATIC_EXPORT=1` in `next.config.ts`):

- **Appointment form** posts to `api/appointment.php` (`hosting/hostinger/api/`), the PHP twin of `app/api/appointments/route.node.ts`: same validation, rate limit, bot checks and JSON responses. It validates against `api/appointment-options.json`, generated at build time from the site's own data, and sends through PHP `mail()`, so no SMTP password is stored. Set the From and To addresses in `api/config.php` (blocked from the web by `api/.htaccess`).
- **Redirects, security headers, caching, clean URLs and the 404 page** live in `hosting/hostinger/.htaccess` instead of `next.config.ts` and `proxy.node.ts`. Keep the redirects in both places in sync.
- **File naming:** `*.node.ts` files (API route, proxy, Node robots/sitemap) are only built for Node; `*.static.ts` files only for the static export, which needs `dynamic = "force-static"` that Cache Components forbids. Cache Components and Partial Prefetching are off in the static build (not supported by export).
- Images are served as-is (no optimiser on shared hosting).

After upload, check the deep links listed above return 200, and send one test enquiry.
