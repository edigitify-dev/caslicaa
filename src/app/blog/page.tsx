
import { CmsText, CmsLink as Link } from "@/components/cms/content";



import type { Metadata } from "next";
import { ContentImage as Image } from "@/components/ui/content-image";

import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  User,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { getBlogs } from "@/lib/data-fetchers";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Engineering Blog & Technical Guides | ${siteConfig.name}`,
  description:
    "Explore in-depth technical guides on industrial desiccant dehumidification, dry room dew-point engineering, cleanroom RH compliance, and heat recovery technology.",
};

export default async function BlogPage() {
  const blogPosts = await getBlogs();
  const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const gridPosts = featuredPost
    ? blogPosts.filter((post) => post.slug !== featuredPost.slug)
    : blogPosts;

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* 1. Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <Link href="/" className="transition-colors hover:text-zinc-900">
                <CmsText>Home</CmsText>
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
              <span className="text-primary font-semibold">
                <CmsText>Engineering Blog &amp; Insights</CmsText>
              </span>
            </nav>
          </Reveal>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal delay={0.05}>
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                  <CmsText>
                    Industrial Engineering Insights &amp; Technical Resources
                  </CmsText>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
                  <CmsText>
                    In-depth technical guides, thermodynamic analyses, cleanroom
                    RH compliance standards, and energy-recovery breakthroughs
                    written by Casilica engineering leads.
                  </CmsText>
                </p>
              </Reveal>
            </div>

            {/* Quick Metrics Badge */}
            <Reveal delay={0.15} className="shrink-0">
              <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 shadow-xs">
                <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-xl">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-zinc-900">
                    <CmsText>{blogPosts.length}</CmsText>
                    <CmsText> Technical Guides</CmsText>
                  </div>
                  <div className="text-xs font-medium text-zinc-500">
                    <CmsText>Free Engineering Knowledge</CmsText>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Featured Hero Blog Post */}
      {featuredPost && (
        <section className="border-b border-zinc-200 bg-zinc-50/70 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-primary mb-4 text-xs font-bold tracking-wider uppercase">
                <CmsText>Featured Engineering Analysis</CmsText>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="group hover:border-primary/40 relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl transition-all duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 lg:col-span-7 lg:aspect-auto">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Content Frame */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                    <div>
                      <span className="text-primary mb-2 block text-xs font-extrabold tracking-wider uppercase">
                        <CmsText>{featuredPost.category}</CmsText>
                      </span>

                      <h2 className="group-hover:text-primary text-2xl leading-snug font-bold tracking-tight text-zinc-900 transition-colors sm:text-3xl lg:text-3xl">
                        <Link href={`/blog/${featuredPost.slug}`}>
                          <CmsText>{featuredPost.title}</CmsText>
                        </Link>
                      </h2>

                      <p className="mt-4 line-clamp-3 text-sm leading-relaxed font-medium text-zinc-600 md:text-base">
                        <CmsText>{featuredPost.excerpt}</CmsText>
                      </p>
                    </div>

                    {/* Author & Meta */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-xs font-bold text-zinc-700">
                          <User className="text-primary h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-zinc-900">
                            <CmsText>{featuredPost.author.name}</CmsText>
                          </div>
                          <div className="text-[11px] font-medium text-zinc-500">
                            <CmsText>{featuredPost.author.role}</CmsText>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                          <CmsText>{featuredPost.publishedAt}</CmsText>
                        </span>
                        <span>
                          <CmsText>•</CmsText>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-zinc-400" />
                          <CmsText>{featuredPost.readTime}</CmsText>
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="bg-primary hover:bg-primary-hover mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md transition-all active:scale-[0.99]"
                    >
                      <span>
                        <CmsText>Read Technical Guide</CmsText>
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 3. Articles Grid Section */}
      <section className="border-b border-zinc-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>Latest Technical Articles</CmsText>
              </h2>
              <p className="mt-1 text-sm font-medium text-zinc-600">
                <CmsText>
                  Browse our collection of engineering guides across industrial
                  dehumidification domains.
                </CmsText>
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group hover:border-primary/40 flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <span className="text-primary mb-1 block text-[11px] font-extrabold tracking-wider uppercase">
                      <CmsText>{post.category}</CmsText>
                    </span>

                    {/* Metadata */}
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                        <CmsText>{post.publishedAt}</CmsText>
                      </span>
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Clock className="h-3.5 w-3.5 text-zinc-400" />
                        <CmsText>{post.readTime}</CmsText>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="group-hover:text-primary line-clamp-2 text-lg leading-snug font-bold tracking-tight text-zinc-900 transition-colors">
                      <CmsText>{post.title}</CmsText>
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed font-medium text-zinc-600">
                      <CmsText>{post.excerpt}</CmsText>
                    </p>
                  </div>

                  {/* Footer Author & CTA */}
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-bold text-zinc-600">
                        <User className="text-primary h-3.5 w-3.5" />
                      </div>
                      <span className="line-clamp-1 text-xs font-bold text-zinc-700">
                        <CmsText>{post.author.name}</CmsText>
                      </span>
                    </div>

                    <span className="text-primary inline-flex items-center gap-1 text-xs font-bold transition-transform group-hover:translate-x-0.5">
                      <CmsText>Read Guide</CmsText>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Consultation CTA Banner */}
      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl sm:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              <CmsText>Have a Specific Humidity Control Challenge?</CmsText>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed font-medium text-zinc-600 sm:text-base">
              <CmsText>
                Our engineering team provides custom psychrometric calculations,
                dry room sizing, and energy recovery assessments for industrial
                manufacturing facilities across India.
              </CmsText>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group bg-primary shadow-primary/20 hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all"
              >
                <span>
                  <CmsText>Talk to our expert</CmsText>
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-7 py-3.5 text-sm font-bold text-zinc-900 transition-all hover:bg-zinc-100"
              >
                <span>
                  <CmsText>Try Psychrometric Calculator</CmsText>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
