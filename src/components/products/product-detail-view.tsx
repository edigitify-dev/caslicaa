"use client";

import { CmsText, CmsAnchor, CmsLink as Link } from "@/components/cms/content";
import { useEffect, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";
import { EnquiryModal } from "@/components/products/enquiry-modal";
import { ProductGallery } from "@/components/products/product-gallery";
import { CatalogueDownload } from "@/components/products/catalogue-download";
import { FaqSection } from "@/components/sections/faq-section";
import {
  MonitoringBanner,
  MonitoringFeatures,
} from "@/components/products/product-monitoring";
import type { ProductDetail } from "@/config/products";
import { CtaSection } from "../sections/cta-section";

const container = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

// Components (not complete machines) have no control panel, so the
// monitoring-software banner and feature strip are hidden for them.
const NO_MONITORING = new Set(["desiccant-rotor", "plate-type-heat-exchanger"]);

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: ProductDetail;
  relatedProducts: ProductDetail[];
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const hasApplications = product.applications.length > 0;
  const showMonitoring = !NO_MONITORING.has(product.slug);
  const sections = [
    { label: "Overview", id: "overview" },
    { label: "Specifications", id: "specifications" },
    ...(hasApplications ? [{ label: "Applications", id: "applications" }] : []),
    { label: "FAQs", id: "frequently-asked-questions" },
    { label: "Related equipment", id: "related-equipment" },
  ];
  const gallery = product.gallery.length
    ? product.gallery
    : [
        {
          url: product.mainImage,
          alt: product.title,
          caption: product.modelSeries,
        },
      ];
  const applicationNames = product.applications
    .map((application) => application.title)
    .join(", ");
  const keySpecifications = product.specifications
    .slice(0, 4)
    .map((specification) => `${specification.label}: ${specification.value}`)
    .join("; ");
  const faqItems = [
    {
      question: `What is the ${product.title} designed to do?`,
      answer: product.description,
    },
    {
      question: `Where is the ${product.title} used?`,
      answer: applicationNames
        ? `Typical applications include ${applicationNames}.`
        : `${product.subtitle} Casilica can review your process and site conditions to assess whether this equipment is suitable.`,
    },
    {
      question: `What technical details are available for the ${product.title}?`,
      answer: keySpecifications
        ? `Published product details include ${keySpecifications}. The final selection should be checked against your process requirements.`
        : product.overview,
    },
    {
      question: `What information should I share to get a recommendation?`,
      answer:
        "Share the process or room being served, required airflow, target temperature or humidity conditions, and relevant site constraints. The engineering team can use these details to review a suitable configuration.",
    },
  ];

  // Highlight the section tab that is currently in view
  useEffect(() => {
    const ids = [
      "overview",
      "specifications",
      ...(hasApplications ? ["applications"] : []),
      "frequently-asked-questions",
      "related-equipment",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasApplications]);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* ───────── Hero: summary left, gallery right ───────── */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f8f7_0%,#ffffff_100%)]">
        <div
          className={`${container} pt-[calc(var(--site-header-height)+1.75rem)] pb-8 md:pt-[calc(var(--site-header-height)+2.25rem)] lg:pb-10`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-zinc-600"
            >
              <Link href="/" className={`hover:text-primary ${focus}`}>
                <CmsText>Home</CmsText>
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="size-3 shrink-0 text-zinc-400"
              />
              <Link href="/products" className={`hover:text-primary ${focus}`}>
                <CmsText>Products</CmsText>
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="size-3 shrink-0 text-zinc-400"
              />
              <span
                aria-current="page"
                className="max-w-[65vw] truncate font-medium text-zinc-900 sm:max-w-none"
              >
                <CmsText>{product.title}</CmsText>
              </span>
            </nav>
            <Link
              href="/products"
              className={`hidden min-h-10 items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-5 text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900 sm:inline-flex ${focus}`}
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              <CmsText>All products</CmsText>
            </Link>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:mt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            {/* Summary */}
            <div className="min-w-0 max-lg:order-2">
              {/* <p className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 shadow-[0_6px_18px_-10px_rgba(21,45,38,0.3)] ring-1 ring-zinc-900/5">
                <CmsText>{product.modelSeries}</CmsText>
              </p> */}
              <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.05em] text-balance text-zinc-950">
                <CmsText>{product.title}</CmsText>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-500 lg:text-xl lg:leading-8">
                <CmsText>{product.subtitle}</CmsText>
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
                {product.specifications.slice(0, 2).map((spec) => {
                  return (
                    <div
                      key={spec.label}
                      className="flex min-w-0 items-center gap-4 rounded-2xl border border-zinc-100 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(21,45,38,0.3)]"
                    >
                      <div className="min-w-0">
                        <dt className="text-xs leading-5 text-zinc-500">
                          <CmsText>{spec.label}</CmsText>
                        </dt>
                        <dd className="mt-0.5 text-base leading-6 font-semibold text-zinc-900 lg:text-lg">
                          <CmsText>{spec.value}</CmsText>
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className={`inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-[#0a4636] px-9 text-sm font-semibold text-white shadow-[0_14px_28px_-12px_rgba(10,70,54,0.7)] transition-colors hover:bg-[#083a2d] ${focus}`}
                >
                  <CmsText>Request a quote</CmsText>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
                <CatalogueDownload slug={product.slug} title={product.title} />
              </div>
            </div>

            {/* Gallery */}
            <ProductGallery images={gallery} title={product.title} />
          </div>

          {showMonitoring && <MonitoringBanner className="mt-10 lg:mt-12" />}
        </div>
      </section>

      {showMonitoring && <MonitoringFeatures />}

      {/* ───────── Section nav ───────── */}
      <nav
        aria-label="Product sections"
        className="sticky top-[60px] z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md md:top-16"
      >
        <div className={container}>
          <div className="-mx-1 flex scrollbar-none gap-1 overflow-x-auto py-2.5">
            {sections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <CmsAnchor
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`focus-visible:outline-primary flex min-h-10 shrink-0 items-center rounded-full px-4 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                    isActive
                      ? "bg-zinc-900 font-medium text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <CmsText>{section.label}</CmsText>
                </CmsAnchor>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ───────── Overview ───────── */}
      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-44 py-14 sm:scroll-mt-36 md:py-20 lg:py-28"
      >
        <div
          className={`${container} grid items-start gap-8 lg:grid-cols-[0.7fr_2fr] lg:gap-20`}
        >
          <div className="lg:sticky lg:top-40">
            <h2
              id="overview-heading"
              className="max-w-xs text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl"
            >
              <CmsText>A closer look.</CmsText>
            </h2>
            <div className="bg-primary mt-6 h-1 w-12 rounded-full" />
          </div>
          <div className="min-w-0">
            <p className="max-w-3xl text-xl leading-8 text-zinc-900 sm:text-2xl sm:leading-10">
              <CmsText>{product.description}</CmsText>
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-500">
              <CmsText>{product.overview}</CmsText>
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-5">
              {product.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl bg-[#f5f7f3] p-6 ring-1 ring-zinc-900/5 transition-shadow hover:shadow-md sm:p-7"
                >
                  <h3 className="text-lg leading-snug font-medium tracking-tight text-zinc-900 sm:text-xl">
                    <CmsText>{feature.title}</CmsText>
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-zinc-500">
                    <CmsText>{feature.description}</CmsText>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Specifications ───────── */}
      <section
        id="specifications"
        aria-labelledby="specifications-heading"
        className="scroll-mt-44 bg-[#f0f5ed] py-14 text-zinc-800 sm:scroll-mt-36 md:py-20 lg:py-28"
      >
        <div
          className={`${container} grid items-start gap-10 lg:grid-cols-[0.7fr_2fr] lg:gap-20`}
        >
          <div className="lg:sticky lg:top-40">
            <h2
              id="specifications-heading"
              className="text-primary-dark max-w-xs text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl"
            >
              <CmsText>The details that matter.</CmsText>
            </h2>
          </div>

          <div className="ring-primary/15 overflow-hidden rounded-3xl bg-white ring-1">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">
                <CmsText>Technical specifications for </CmsText>
                <CmsText>{product.title}</CmsText>
              </caption>
              <tbody>
                {product.specifications.map((spec, index) => (
                  <tr
                    key={spec.label}
                    className={`hover:bg-primary/5 transition-colors ${
                      index !== product.specifications.length - 1
                        ? "border-b border-zinc-200"
                        : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="w-[43%] px-5 py-5 align-top text-[13px] leading-6 font-normal break-words text-zinc-600 sm:w-[42%] sm:px-8 sm:text-sm"
                    >
                      <CmsText>{spec.label}</CmsText>
                    </th>
                    <td className="py-5 pr-5 align-top text-sm leading-6 font-medium break-words text-zinc-800 sm:pr-8 sm:text-base">
                      <CmsText>{spec.value}</CmsText>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────── Applications ───────── */}
      {hasApplications && (
        <section
          id="applications"
          aria-labelledby="applications-heading"
          className="scroll-mt-44 py-14 sm:scroll-mt-36 md:py-20 lg:py-28"
        >
          <div className={container}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12">
              <h2
                id="applications-heading"
                className="text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl"
              >
                <CmsText>Where it works.</CmsText>
              </h2>
              <Link
                href="/industries"
                className={`hover:text-primary hover:border-primary inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-300 px-5 text-sm text-zinc-700 transition-colors ${focus}`}
              >
                <CmsText>All industries</CmsText>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {product.applications.map((application) => (
                <Link
                  key={application.title}
                  href={application.href}
                  className={`group relative block aspect-[4/3] min-w-0 overflow-hidden rounded-3xl bg-zinc-200 ${focus}`}
                >
                  <Image
                    src={application.image}
                    alt={application.title}
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <h3 className="text-xl leading-snug font-medium tracking-tight text-white">
                        <CmsText>{application.title}</CmsText>
                      </h3>
                      <p className="mt-1 text-xs text-white/70">
                        <CmsText>Explore application</CmsText>
                      </p>
                    </div>
                    <span className="group-hover:bg-primary flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-zinc-900 transition-colors group-hover:text-white">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        items={faqItems}
        className="border-t border-zinc-200 bg-white"
      />

      {/* ───────── Related equipment ───────── */}
      <section
        id="related-equipment"
        aria-labelledby="related-heading"
        className="scroll-mt-44 bg-[#f5f7f3] py-14 sm:scroll-mt-36 md:py-20 lg:py-28"
      >
        <div className={container}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <h2
              id="related-heading"
              className="text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl"
            >
              <CmsText>Explore other equipment.</CmsText>
            </h2>
            <Link
              href="/products"
              className={`hover:text-primary hover:border-primary inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-300 bg-white px-5 text-sm text-zinc-700 transition-colors ${focus}`}
            >
              <CmsText>View the collection</CmsText>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {relatedProducts.map((related) => (
              <Link
                key={related.slug}
                href={`/products/${related.slug}`}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-zinc-900/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-zinc-900/10 ${focus}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src={related.mainImage}
                    alt={related.title}
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                    className="object-contain p-6 transition-transform duration-700 motion-safe:group-hover:scale-[1.04] sm:p-8"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="group-hover:text-primary text-xl leading-snug font-medium tracking-tight transition-colors">
                    <CmsText>{related.title}</CmsText>
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    <CmsText>{related.subtitle}</CmsText>
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="text-primary flex items-center gap-2 text-sm font-medium">
                      <CmsText>Explore product</CmsText>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultProduct={product.title}
      />
    </div>
  );
}
