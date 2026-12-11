import type { Metadata } from "next";
import { ContentImage as Image } from "@/components/ui/content-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  PhoneCall,
  Share2,
  User,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { getBlogs, getBlogBySlug } from "@/lib/data-fetchers";
import { getRelatedBlogPosts } from "@/config/blogs"; // Keep this for now, or we can just fetch all and filter
import { createPageMetadata, isoDate } from "@/lib/seo";
import { blogSchema } from "@/lib/seo-schemas";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateStaticParams() {
  const blogPosts = await getBlogs();
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) return {};

  return createPageMetadata({
    path: `/blog/${slug}`,
    title: post.title,
    description:
      slug === "lithium-ion-dry-room-dew-point-engineering"
        ? "A practical overview of lithium-ion dry-room design, dew-point targets, airflow control, and moisture-load management."
        : post.excerpt,
    image: post.image,
    article: {
      publishedTime: isoDate(post.publishedAt),
      author: post.author.name,
    },
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) notFound();

  // Using a simple fallback for related posts (latest 3) since we didn't add related posts logic to the fetcher yet
  const allPosts = await getBlogs();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <JsonLd data={blogSchema(post)} />
      {/* 1. Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <Link
                  href="/"
                  className="transition-colors hover:text-zinc-900"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <Link
                  href="/blog"
                  className="transition-colors hover:text-zinc-900"
                >
                  Engineering Blog
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="text-primary line-clamp-1 font-semibold">
                  {post.title}
                </span>
              </nav>

              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                All Articles
              </Link>
            </div>
          </Reveal>

          {/* Title & Category Header */}
          <Reveal delay={0.05}>
            <span className="text-primary mb-2 block text-xs font-extrabold tracking-wider uppercase">
              {post.category}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
              {post.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
              {post.excerpt}
            </p>
          </Reveal>

          {/* Author & Published Meta */}
          <Reveal delay={0.2} className="mt-6 border-t border-zinc-100 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900">
                    {post.author.name}
                  </div>
                  <div className="text-xs font-medium text-zinc-500">
                    {post.author.role}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-zinc-400" />
                  {post.publishedAt}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-zinc-400" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Main Article Body Section */}
      <section className="border-b border-zinc-200 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Main Hero Cover Image */}
          <Reveal>
            <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 shadow-xl">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1000px"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Key Takeaways Box */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <Reveal delay={0.05} className="mb-12">
              <div className="border-primary/20 bg-primary/5 rounded-2xl border p-6 shadow-xs md:p-8">
                <div className="text-primary mb-4 flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
                  <Lightbulb className="h-5 w-5" />
                  <span>Key Engineering Takeaways</span>
                </div>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((takeaway, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-xs leading-relaxed font-semibold text-zinc-800 sm:text-sm"
                    >
                      <CheckCircle2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {/* Table of Contents */}
          {post.tableOfContents && post.tableOfContents.length > 0 && (
            <Reveal delay={0.1} className="mb-12">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-wider text-zinc-500 uppercase">
                  <BookOpen className="h-4 w-4" />
                  <span>Table of Contents</span>
                </div>
                <nav className="flex flex-col gap-2">
                  {post.tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="hover:text-primary inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 transition-colors sm:text-sm"
                    >
                      <span className="bg-primary h-1.5 w-1.5 rounded-full" />
                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </Reveal>
          )}

          {/* Article Introduction Paragraph */}
          <Reveal delay={0.15}>
            <div className="border-primary mb-10 rounded-r-xl border-l-4 bg-zinc-50/50 py-1 pl-5 text-base leading-relaxed font-medium text-zinc-700 md:text-lg">
              {post.content.intro}
            </div>
          </Reveal>

          {/* Sections List */}
          <div className="space-y-12">
            {post.content.sections.map((section, idx) => (
              <Reveal key={section.id} delay={idx * 0.05}>
                <div id={section.id} className="scroll-mt-32">
                  <h2 className="mb-4 text-2xl leading-snug font-bold tracking-tight text-zinc-900 sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mb-6 text-sm leading-relaxed font-medium text-zinc-700 sm:text-base">
                    {section.content}
                  </p>

                  {/* Optional Callout */}
                  {section.callout && (
                    <div className="border-primary bg-primary/5 my-6 rounded-2xl border-l-4 p-5 text-xs leading-relaxed font-bold text-zinc-900 shadow-xs sm:text-sm">
                      {section.callout}
                    </div>
                  )}

                  {/* Optional Bullet Points */}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="my-6 space-y-2.5 pl-2">
                      {section.bulletPoints.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-xs leading-relaxed font-medium text-zinc-700 sm:text-sm"
                        >
                          <span className="bg-primary mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Conclusion */}
          <Reveal delay={0.2} className="mt-12 border-t border-zinc-200 pt-8">
            <h3 className="mb-3 text-xl font-bold text-zinc-900">
              Conclusion &amp; Design Summary
            </h3>
            <p className="text-sm leading-relaxed font-medium text-zinc-700 sm:text-base">
              {post.content.conclusion}
            </p>
          </Reveal>

          {/* Tags */}
          <Reveal
            delay={0.25}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <span className="mr-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
              Tags:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-3.5 py-1 text-xs font-semibold text-zinc-700"
              >
                #{tag}
              </span>
            ))}
          </Reveal>

          {/* Author Info Card */}
          <Reveal delay={0.3} className="mt-12">
            <div className="flex flex-col items-start gap-6 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="bg-primary/10 text-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold">
                <User className="h-7 w-7" />
              </div>
              <div>
                <div className="text-primary text-xs font-bold tracking-wider uppercase">
                  Written By
                </div>
                <div className="text-lg font-bold text-zinc-900">
                  {post.author.name}
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-500">
                  {post.author.role}
                </div>
                <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                  Engineering applications and thermodynamics design team at
                  Casilica, dedicated to solving complex humidity, condensation,
                  and dry room challenges across Indian industry.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Related Articles Section */}
      {relatedPosts.length > 0 && (
        <section className="border-b border-zinc-200 bg-zinc-50/70 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Related Engineering Guides
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="group hover:border-primary/40 flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        sizes="350px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-primary mb-1 block text-[10px] font-extrabold tracking-wider uppercase">
                      {rPost.category}
                    </span>
                    <h3 className="group-hover:text-primary line-clamp-2 text-base font-bold tracking-tight text-zinc-900 transition-colors">
                      {rPost.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-semibold text-zinc-500">
                    <span>{rPost.readTime}</span>
                    <span className="text-primary flex items-center gap-1">
                      Read <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Consultation CTA Banner */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 shadow-md sm:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Need a Custom Solution for Your Facility?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed font-medium text-zinc-600 sm:text-base">
              Talk directly with Casilica engineers to size desiccant rotors,
              design dry room containment, or integrate exhaust heat recovery
              loops.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group bg-primary shadow-primary/20 hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Talk to our expert</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
