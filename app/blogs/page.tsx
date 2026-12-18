import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/data/blogs";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AppointmentBand } from "@/components/shared/AppointmentBand";

export const metadata = pageMetadata({
  title: "Health Library — Articles & News",
  description: "Health articles from Skyline Healthcare, Kolathur: preventive check-ups, understanding diabetes, and simple tips for a healthy heart.",
  path: "/blogs",
});

export default function BlogsPage() {
  const [lead, ...rest] = blogPosts;
  return (
    <>
      <PageHero
        eyebrow="Health library"
        title={
          <>
            Articles &amp; <span className="accent-serif text-teal-700">health insights.</span>
          </>
        }
        lede="Practical guidance from Skyline Healthcare to help you and your family stay well."
        crumbs={[{ name: "Health Library", href: "/blogs" }]}
      />

      <section className="container-x" aria-label="Articles">
        <ScrollReveal y={30}>
          <Link href={`/blogs/${lead.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-white lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
              <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.1s] group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                {lead.category} · <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-teal-700 md:text-4xl">{lead.title}</h2>
              <p className="mt-4 leading-relaxed text-slate">{lead.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-700">
                Read article <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        </ScrollReveal>

        <StaggerAnimation as="ul" className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={`/blogs/${post.slug}`} className="group block h-full overflow-hidden rounded-[2rem] bg-white">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-[1.1s] group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                    {post.category} · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-teal-700">{post.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate">{post.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </StaggerAnimation>
      </section>

      <AppointmentBand title="Due for a check-up?" body="Regular check-ups help detect problems early. Send us an enquiry and our team will call you to arrange a convenient time." />
    </>
  );
}
