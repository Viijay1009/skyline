import { departments } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { blogPosts } from "@/lib/data/blogs";
import { absoluteUrl } from "@/lib/utils";

const LAST_CONTENT_UPDATE = new Date("2026-12-15");

type Entry = { url: string; lastModified: Date; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number };

/** Every public page, for sitemap.xml. */
export function sitemapEntries(): Entry[] {
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly", lastModified = LAST_CONTENT_UPDATE) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/departments", 0.9),
    ...departments.map((d) => page(`/departments/${d.slug}`, 0.8)),
    page("/doctors", 0.9),
    ...doctors.map((d) => page(`/doctors/${d.slug}`, 0.7)),
    page("/appointment", 0.9),
    page("/about", 0.7),
    page("/facilities", 0.7),
    page("/contact", 0.8),
    page("/blogs", 0.6, "weekly"),
    ...blogPosts.map((p) => page(`/blogs/${p.slug}`, 0.5, "yearly", new Date(p.publishedAt))),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c] ?? c);

export function sitemapResponse() {
  const urls = sitemapEntries()
    .map(
      (e) =>
        `<url>\n<loc>${escapeXml(e.url)}</loc>\n<lastmod>${e.lastModified.toISOString()}</lastmod>\n<changefreq>${e.changeFrequency}</changefreq>\n<priority>${e.priority}</priority>\n</url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}

export function robotsResponse() {
  const body = ["User-Agent: *", "Allow: /", "Disallow: /api/", "", `Host: ${absoluteUrl("/")}`, "", `Sitemap: ${absoluteUrl("/sitemap.xml")}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
