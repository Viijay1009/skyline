import type { Metadata, Viewport } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingCall } from "@/components/layout/FloatingCall";
import { JsonLd } from "@/components/seo/JsonLd";
import { introBootScript } from "@/components/motion/intro-script";
import { hospitalSchema } from "@/lib/seo";
import { site } from "@/lib/data/site";

// Headings: Montserrat, the same geometric capitals as the logo and the sign on the building.
// Body: Source Sans 3, an open, highly legible text face for long clinical content.
const display = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"] });
const body = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin"], display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Skyline Healthcare | Maternity & Children’s Hospital in Kolathur, Chennai",
    template: "%s | Skyline Healthcare",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Skyline Healthcare",
    "maternity hospital Kolathur",
    "children's hospital Chennai",
    "Level 3 NICU Chennai",
    "neonatologist Kolathur",
    "gynaecologist Kolathur",
    "paediatrician Kolathur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    images: [{ url: "/images/site/og-default.jpg", width: 1200, height: 630, alt: "Skyline Healthcare, Kolathur" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#102F43",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable}`}
      // The boot script adds classes / data attributes before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingCall />
        <JsonLd data={hospitalSchema()} />
      </body>
    </html>
  );
}
