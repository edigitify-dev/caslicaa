import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, ChevronRight, Clock, User } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { blogPosts } from "@/config/blogs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Engineering Blog & Technical Guides | ${siteConfig.name}`,
  description:
    "Explore in-depth technical guides on industrial desiccant dehumidification, dry room dew-point engineering, cleanroom RH compliance, and heat recovery technology.",
};

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const gridPosts = blogPosts.filter((post) => post.slug !== featuredPost.slug);

  return (
    <div className="bg-white text-zinc-900 min-h-screen">
      {/* 1. Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <Link href="/" className="transition-colors hover:text-zinc-900">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
              <span className="font-semibold text-primary">Engineering Blog &amp; Insights</span>
            </nav>
          </Reveal>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal delay={0.05}>
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                  Industrial Engineering Insights &amp; Technical Resources
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-base font-medium text-zinc-600 md:text-lg leading-relaxed">
                  In-depth technical guides, thermodynamic analyses, cleanroom RH compliance standards, and energy-recovery breakthroughs written by Casilica engineering leads.
                </p>
              </Reveal>
            </div>

            {/* Quick Metrics Badge */}
            <Reveal delay={0.15} className="shrink-0">
              <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-zinc-900">{blogPosts.length} Technical Guides</div>
                  <div className="text-xs font-medium text-zinc-500">Free Engineering Knowledge</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Featured Hero Blog Post */}
      {featuredPost && (
        <section className="bg-zinc-50/70 py-12 md:py-16 border-b border-zinc-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-4 text-xs font-bold uppercase tracking-wider text-primary">
                Featured Engineering Analysis
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl transition-all duration-500 hover:border-primary/40">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image Frame */}
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-7 overflow-hidden bg-zinc-950">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent lg:hidden" />
                    <div className="absolute top-4 left-4 inline-flex items-center rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-primary shadow-sm">
                      {featuredPost.category}
                    </div>
                  </div>

                  {/* Content Frame */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                    <div>
                      <div className="hidden lg:inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-primary mb-4">
                        {featuredPost.category}
                      </div>

                      <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-3xl leading-snug group-hover:text-primary transition-colors">
                        <Link href={`/blog/${featuredPost.slug}`}>
                          {featuredPost.title}
                        </Link>
                      </h2>

                      <p className="mt-4 text-sm md:text-base leading-relaxed text-zinc-600 font-medium line-clamp-3">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    {/* Author & Meta */}
                    <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 font-bold text-xs">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-zinc-900">{featuredPost.author.name}</div>
                          <div className="text-[11px] text-zinc-500 font-medium">{featuredPost.author.role}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                          {featuredPost.publishedAt}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-zinc-400" />
                          {featuredPost.readTime}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-primary-hover active:scale-[0.99]"
                    >
                      <span>Read Technical Guide</span>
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
      <section className="py-16 md:py-24 bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Latest Technical Articles
              </h2>
              <p className="mt-1 text-sm text-zinc-600 font-medium">
                Browse our collection of engineering guides across industrial dehumidification domains.
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/90 backdrop-blur-md px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-primary shadow-xs">
                        {post.category}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                        {post.publishedAt}
                      </span>
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Clock className="h-3.5 w-3.5 text-zinc-400" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2 text-xs text-zinc-600 font-medium line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Footer Author & CTA */}
                  <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 text-[10px] font-bold">
                        <User className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <span className="text-xs font-bold text-zinc-700 line-clamp-1">{post.author.name}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-0.5 transition-transform">
                      Read Guide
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
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 sm:p-12 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              Have a Specific Humidity Control Challenge?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
              Our engineering team provides custom psychrometric calculations, dry room sizing, and energy recovery assessments for industrial manufacturing facilities across India.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover"
              >
                <span>Talk to an Airgineer</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-7 py-3.5 text-sm font-bold text-zinc-900 transition-all hover:bg-zinc-100"
              >
                <span>Try Psychrometric Calculator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
