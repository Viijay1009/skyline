import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
/**
 * STATIC_EXPORT=1 builds plain HTML files for shared hosting such as Hostinger (npm run build:hostinger).
 * That build has no Node server: the appointment API and proxy (named *.node.ts) are left out, the
 * form posts to a PHP handler instead, and headers/redirects move to hosting/hostinger/.htaccess.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

// Next.js injects small inline scripts for hydration, so 'unsafe-inline' is required for scripts
// without nonce-based (fully dynamic) rendering. Everything else is locked to this origin,
// except the Google Maps embed on the contact and home pages.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src https://maps.google.com https://www.google.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Self-contained server build in .next/standalone (see DEPLOYMENT.md, "Any Node.js host"),
  // or static HTML in out/ for shared hosting.
  output: staticExport ? "export" : "standalone",
  // Server-only files are named *.node.ts and only picked up by the Node build;
  // *.static.ts files exist only for the static build.
  pageExtensions: staticExport ? ["tsx", "ts", "static.ts"] : ["tsx", "ts", "node.ts"],
  // Neither is supported by static export; nothing in the app depends on them.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Shared hosting has no image optimiser; the source images are already sized WebP.
    unoptimized: staticExport,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2400],
    minimumCacheTTL: 2678400,
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/brand/**" }],
  },
  ...(staticExport ? {} : { headers, redirects }),
};

/** Headers for the Node build; the static build sets the same in hosting/hostinger/.htaccess. */
async function headers() {
  return [
    { source: "/:path*", headers: securityHeaders },
    {
      source: "/videos/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
    {
      source: "/images/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
    },
  ];
}

/** Preserve every URL from the previous WordPress site (mirrored in hosting/hostinger/.htaccess). */
async function redirects() {
  return [
    { source: "/about-us", destination: "/about", permanent: true },
    { source: "/contact-us", destination: "/contact", permanent: true },
    { source: "/services", destination: "/departments", permanent: true },
    { source: "/services/:slug", destination: "/departments/:slug", permanent: true },
    { source: "/paediatrics-neonatology", destination: "/departments/paediatrics-neonatology", permanent: true },
    { source: "/doctor/:slug", destination: "/doctors/:slug", permanent: true },
    { source: "/5-simple-tips-to-keep-your-heart-healthy", destination: "/blogs/5-simple-tips-to-keep-your-heart-healthy", permanent: true },
    {
      source: "/understanding-diabetes-symptoms-prevention-and-management",
      destination: "/blogs/understanding-diabetes-symptoms-prevention-and-management",
      permanent: true,
    },
    { source: "/why-regular-health-check-ups-are-important", destination: "/blogs/why-regular-health-check-ups-are-important", permanent: true },
    { source: "/hello-world", destination: "/blogs", permanent: true },
    { source: "/pricing", destination: "/contact", permanent: true },
    { source: "/coming-soon", destination: "/", permanent: true },
    { source: "/category/:path*", destination: "/blogs", permanent: true },
    { source: "/feed", destination: "/blogs", permanent: true },
  ];
}

export default nextConfig;
