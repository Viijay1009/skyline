import { sitemapResponse } from "@/lib/seo-files";

// Node build (prerendered at build time). The static build uses route.static.ts.
export function GET() {
  return sitemapResponse();
}
