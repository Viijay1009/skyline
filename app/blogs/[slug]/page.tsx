import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { blogPosts, getBlogPost, type BlogBlock } from "@/lib/data/blogs";
import { site } from "@/lib/data/site";
import { pageMetadata, hospitalId } from "@/lib/seo";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageReveal } from "@/components/motion/PageReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { AppointmentBand } from "@/components/shared/AppointmentBand";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blogs/${post.slug}`, image: post.image, type: "article" });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight text-navy-800 md:text-3xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 font-display text-xl font-semibold text-navy-800">{block.text}</h3>;
    case "p":
      return <p className="mt-4 text-lg leading-[1.8] text-slate">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-lg leading-relaxed text-slate">
              <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-700" />
              {item}
            </li>
          ))}
        </ul>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const index = blogPosts.findIndex((p) => p.slug === post.slug);
  const next = blogPosts[(index + 1) % blogPosts.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: absoluteUrl(post.image),
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          mainEntityOfPage: absoluteUrl(`/blogs/${post.slug}`),
          author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
          publisher: { "@id": hospitalId },
        }}
      />
      <PageReveal>
        <article>
          <header className="container-x pb-12 pt-36 md:pt-48">
            <div className="mx-auto max-w-3xl">
              <div data-hero-item="">
                <Breadcrumbs
                  className="mb-10"
                  items={[
                    { name: "Health Library", href: "/blogs" },
                    { name: post.title, href: `/blogs/${post.slug}` },
                  ]}
                />
              </div>
              <p data-hero-item="" className="eyebrow mb-5">
                {post.category}
              </p>
              <h1 data-hero-item="" className="display-md">
                {post.title}
              </h1>
              <p data-hero-item="" className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate">
                <span>By {site.name}</span>
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden /> {post.readingMinutes} min read
                </span>
              </p>
            </div>
          </header>
          <div className="container-x">
            <ImageMaskReveal className="mx-auto aspect-[21/9] max-w-5xl rounded-[2rem]">
              <div className="absolute inset-0">
                <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
              </div>
            </ImageMaskReveal>
          </div>
          <div className="container-x">
            <div className="mx-auto max-w-3xl pb-8 pt-6">
              {post.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
              <aside className="mt-14 rounded-[1.5rem] bg-aqua p-6 text-[0.95rem] leading-relaxed text-teal-900">
                This article is for general information and does not replace advice from your doctor. For personal medical advice, please consult a
                specialist — call {site.phone.main.display} or{" "}
                <Link href="/appointment" className="font-semibold underline">
                  request an appointment
                </Link>
                .
              </aside>
              <nav aria-label="More articles" className="mt-14 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row">
                <Link href="/blogs" className="inline-flex items-center gap-2 font-semibold text-teal-700">
                  <ArrowLeft className="size-4" aria-hidden /> All articles
                </Link>
                <Link href={`/blogs/${next.slug}`} className="inline-flex items-center gap-2 text-right font-semibold text-navy-800 hover:text-teal-700">
                  Next: {next.title} <ArrowRight className="size-4 shrink-0" aria-hidden />
                </Link>
              </nav>
            </div>
          </div>
        </article>
      </PageReveal>
      <AppointmentBand />
    </>
  );
}
