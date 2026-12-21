import { sitemapResponse } from "@/lib/seo-files";

// Static build only: export needs this flag, which the Node build (Cache Components) forbids.
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse();
}
