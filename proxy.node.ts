import { NextResponse, type NextRequest } from "next/server";
import { departmentSlugs } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { blogPosts } from "@/lib/data/blogs";

// Detail routes are partially prerendered, so an unknown slug would stream the not-found UI
// with a 200 status (a "soft 404"). Unknown slugs are rewritten to an unmatched path here
// so the custom 404 page is served with a real 404 status.
const known: Record<string, ReadonlySet<string>> = {
  doctors: new Set(doctors.map((d) => d.slug)),
  departments: new Set(departmentSlugs),
  blogs: new Set(blogPosts.map((p) => p.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug, ...rest] = request.nextUrl.pathname.split("/");
  const slugs = known[section];
  if (slugs && slug && (rest.length > 0 || !slugs.has(slug))) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/doctors/:path+", "/departments/:path+", "/blogs/:path+"],
};
