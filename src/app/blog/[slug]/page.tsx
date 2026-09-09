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
import { siteConfig } from "@/config/site";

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

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.excerpt,
  };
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
    <div className="bg-white text-zinc-900 min-h-screen">
      {/* 1. Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <Link href="/" className="transition-colors hover:text-zinc-900">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <Link href="/blog" className="transition-colors hover:text-zinc-900">
                  Engineering Blog
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="font-semibold text-primary line-clamp-1">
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
            <span className="block text-xs font-extrabold uppercase tracking-wider text-primary mb-2">
              {post.category}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
              {post.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 text-base font-medium text-zinc-600 md:text-lg leading-relaxed">
              {post.excerpt}
            </p>
          </Reveal>

          {/* Author & Published Meta */}
          <Reveal delay={0.2} className="mt-6 pt-6 border-t border-zinc-100">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900">{post.author.name}</div>
                  <div className="text-xs font-medium text-zinc-500">{post.author.role}</div>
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
      <section className="py-12 md:py-16 bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Main Hero Cover Image */}
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-xl bg-zinc-950 mb-10">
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
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8 shadow-xs">
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-4">
                  <Lightbulb className="h-5 w-5" />
                  <span>Key Engineering Takeaways</span>
                </div>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-zinc-800 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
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
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-zinc-500 mb-3">
                  <BookOpen className="h-4 w-4" />
                  <span>Table of Contents</span>
                </div>
                <nav className="flex flex-col gap-2">
                  {post.tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="text-xs sm:text-sm font-semibold text-zinc-700 hover:text-primary transition-colors inline-flex items-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </Reveal>
          )}

          {/* Article Introduction Paragraph */}
          <Reveal delay={0.15}>
            <div className="text-base md:text-lg font-medium text-zinc-700 leading-relaxed mb-10 border-l-4 border-primary pl-5 py-1 bg-zinc-50/50 rounded-r-xl">
              {post.content.intro}
            </div>
          </Reveal>

          {/* Sections List */}
          <div className="space-y-12">
            {post.content.sections.map((section, idx) => (
              <Reveal key={section.id} delay={idx * 0.05}>
                <div id={section.id} className="scroll-mt-32">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl mb-4 leading-snug">
                    {section.title}
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-zinc-700 leading-relaxed mb-6">
                    {section.content}
                  </p>

                  {/* Optional Callout */}
                  {section.callout && (
                    <div className="my-6 rounded-2xl border-l-4 border-primary bg-primary/5 p-5 text-xs sm:text-sm font-bold text-zinc-900 leading-relaxed shadow-xs">
                      {section.callout}
                    </div>
                  )}

                  {/* Optional Bullet Points */}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="my-6 space-y-2.5 pl-2">
                      {section.bulletPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-zinc-700 leading-relaxed">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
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
          <Reveal delay={0.2} className="mt-12 pt-8 border-t border-zinc-200">
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Conclusion &amp; Design Summary</h3>
            <p className="text-sm sm:text-base font-medium text-zinc-700 leading-relaxed">
              {post.content.conclusion}
            </p>
          </Reveal>

          {/* Tags */}
          <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mr-2">Tags:</span>
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-zinc-100 px-3.5 py-1 text-xs font-semibold text-zinc-700">
                #{tag}
              </span>
            ))}
          </Reveal>

          {/* Author Info Card */}
          <Reveal delay={0.3} className="mt-12">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                <User className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary">Written By</div>
                <div className="text-lg font-bold text-zinc-900">{post.author.name}</div>
                <div className="text-xs font-medium text-zinc-500 mt-0.5">{post.author.role}</div>
                <p className="mt-2 text-xs text-zinc-600 font-medium leading-relaxed">
                  Engineering applications and thermodynamics design team at Casilica, dedicated to solving complex humidity, condensation, and dry room challenges across Indian industry.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Related Articles Section */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-zinc-50/70 border-b border-zinc-200">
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
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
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
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary block mb-1">
                      {rPost.category}
                    </span>
                    <h3 className="text-base font-bold tracking-tight text-zinc-900 group-hover:text-primary transition-colors line-clamp-2">
                      {rPost.title}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-500">
                    <span>{rPost.readTime}</span>
                    <span className="flex items-center gap-1 text-primary">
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
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 sm:p-12 shadow-md">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              Need a Custom Solution for Your Facility?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
              Talk directly with Casilica engineers to size desiccant rotors, design dry room containment, or integrate exhaust heat recovery loops.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Talk to an Airgineer</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
