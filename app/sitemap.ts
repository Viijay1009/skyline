import type { MetadataRoute } from "next";
import { departments } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { blogPosts } from "@/lib/data/blogs";
import { absoluteUrl } from "@/lib/utils";

const LAST_CONTENT_UPDATE = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified = LAST_CONTENT_UPDATE) => ({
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
