import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CmsAnchor,
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import {
  applications,
  getApplicationBySlug,
  getAllSubApplicationSlugs,
} from "@/config/applications";
import { siteConfig } from "@/config/site";

const container =
  "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const eyebrowClassName = "text-[11px] font-medium tracking-[0.12em] uppercase";

export function generateStaticParams() {
  return [
    ...applications.map((application) => ({ slug: application.slug })),
    ...getAllSubApplicationSlugs().map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);
  if (!application) return {};
  return {
    title: `${application.title} | ${siteConfig.name}`,
    description: application.summary,
  };
}

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);
  if (!application) notFound();

  const effects = application.effectsOfUncontrolledHumidity ?? [];
  const recommendedProducts = application.recommendedProducts ?? [];
  const relatedApps = applications
    .filter((item) => item.slug !== application.slug)
    .slice(0, 4);
  const sections = [
    { href: "#the-challenge", title: "The challenge" },
    { href: "#casilica-solution", title: "Our approach" },
    ...(recommendedProducts.length
      ? [{ href: "#recommended-equipment", title: "Equipment" }]
      : []),
    { href: "#related-applications", title: "More applications" },
  ];

  return (
    <div className="bg-[#fafaf7] text-[#293c35]">
      <section aria-labelledby="application-heading" className="pb-8 md:pb-12">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#dce1d9] py-5 text-xs text-zinc-500 md:py-6"
          >
            <Link href="/" className={`hover:text-primary ${focus}`}>
              <CmsText>Home</CmsText>
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/industries" className={`hover:text-primary ${focus}`}>
              <CmsText>Industries & applications</CmsText>
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#293c35]">
              <CmsText>{application.title}</CmsText>
            </span>
          </nav>

          <div className="grid gap-7 pt-10 pb-9 md:pt-14 md:pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-8">
              <h1
                id="application-heading"
                className="max-w-4xl text-[clamp(2.65rem,5.6vw,5.5rem)] leading-[1.04] font-medium tracking-[-0.055em] text-balance [overflow-wrap:anywhere]"
              >
                <CmsText>{application.title}</CmsText>
              </h1>
            </div>
            <div className="flex flex-col items-start justify-end lg:col-span-4 lg:pb-1">
              <p className="max-w-md text-base leading-7 text-zinc-600 md:text-lg md:leading-8">
                <CmsText>{application.summary}</CmsText>
              </p>
              <Link
                href="/contact"
                className={`group border-primary/40 text-primary hover:border-primary mt-6 inline-flex min-h-11 items-center gap-5 border-b pb-1 text-sm font-medium transition-colors ${focus}`}
              >
                <CmsText>Discuss your application</CmsText>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-12">
            <figure className="min-w-0 lg:col-span-9">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#e5e9e1] sm:aspect-[16/9] lg:aspect-[2/1]">
                <Image
                  src={
                    application.heroImage ||
                    application.image ||
                    "/banner/banner1.png"
                  }
                  alt={application.heroAlt || application.title}
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 70vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-1 pt-3 text-[11px] text-zinc-500">
                <span>
                  <CmsText>{application.title}</CmsText>
                </span>
                {application.heroCredit ? (
                  <CmsAnchor
                    href={application.heroCredit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hover:text-primary underline decoration-zinc-300 underline-offset-3 transition-colors ${focus}`}
                  >
                    <CmsText>Photo: </CmsText>
                    <CmsText>{application.heroCredit.name}</CmsText>
                    <CmsText> / Unsplash</CmsText>
                  </CmsAnchor>
                ) : (
                  <span>
                    <CmsText>Humidity control by Casilica</CmsText>
                  </span>
                )}
              </figcaption>
            </figure>
            <aside
              aria-labelledby="application-environments"
              className="flex flex-col justify-between rounded-sm bg-[#e9eee3] p-6 sm:p-7 lg:col-span-3 lg:mb-7 lg:p-7 xl:p-8"
            >
              <div>
                <h2
                  id="application-environments"
                  className={`${eyebrowClassName} text-primary mb-5`}
                >
                  <CmsText>Where it matters</CmsText>
                </h2>
                <ul className="divide-primary/15 border-primary/15 divide-y border-t">
                  {application.whereItShowsUp.map((item) => (
                    <li
                      key={item}
                      className="py-3.5 text-sm leading-6 xl:text-base"
                    >
                      <CmsText>{item}</CmsText>
                    </li>
                  ))}
                </ul>
              </div>
              <CmsAnchor
                href="#casilica-solution"
                className={`border-primary/20 text-primary mt-5 inline-flex min-h-11 items-center justify-between gap-4 border-t pt-4 text-xs font-medium ${focus}`}
              >
                <CmsText>Explore our approach</CmsText>
                <ArrowDown aria-hidden="true" className="size-4" />
              </CmsAnchor>
            </aside>
          </div>
        </div>
      </section>

      <nav
        aria-label="On this page"
        className="sticky top-[60px] z-30 border-y border-[#dce1d9] bg-[#fafaf7]/95 backdrop-blur-md md:top-16"
      >
        <div className={container}>
          <div className="flex gap-7 overflow-x-auto sm:gap-10 md:gap-14">
            {sections.map((section, index) => (
              <CmsAnchor
                key={section.href}
                href={section.href}
                className={`group hover:border-primary hover:text-primary inline-flex min-h-16 shrink-0 items-center gap-3 border-b-2 border-transparent text-xs text-zinc-600 transition-colors sm:text-sm ${focus}`}
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-zinc-400"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CmsText>{section.title}</CmsText>
              </CmsAnchor>
            ))}
          </div>
        </div>
      </nav>

      <section
        id="the-challenge"
        aria-labelledby="challenge-heading"
        className="scroll-mt-16 py-14 md:py-20 lg:py-24"
      >
        <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-3">
            <h2
              id="challenge-heading"
              className="max-w-xs text-3xl leading-[1.15] tracking-tight sm:text-4xl"
            >
              <CmsText>The challenge.</CmsText>
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-9">
            <p className="max-w-4xl text-xl leading-8 tracking-[-0.015em] md:text-2xl md:leading-10">
              <CmsText>{application.whyItHappens}</CmsText>
            </p>
            <div
              className={`mt-10 grid gap-8 border-t border-[#dce1d9] pt-8 md:mt-12 md:gap-12 ${effects.length && application.causesOfUncontrolledHumidity ? "md:grid-cols-2" : ""}`}
            >
              {application.causesOfUncontrolledHumidity && (
                <div>
                  <h3 className="mb-4 text-lg font-medium">
                    <CmsText>How moisture enters the process</CmsText>
                  </h3>
                  <p className="text-base leading-7 text-zinc-600">
                    <CmsText>
                      {application.causesOfUncontrolledHumidity}
                    </CmsText>
                  </p>
                </div>
              )}
              {effects.length > 0 && (
                <div>
                  <h3 className="mb-4 text-lg font-medium">
                    <CmsText>What is at risk</CmsText>
                  </h3>
                  <ul className="space-y-4">
                    {effects.map((effect) => (
                      <li
                        key={effect}
                        className="flex items-start gap-3 text-sm leading-6 text-zinc-600"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-primary/60 mt-2.5 h-px w-3 shrink-0"
                        />
                        <span>
                          <CmsText>{effect}</CmsText>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="casilica-solution"
        aria-labelledby="solution-heading"
        className="scroll-mt-16 border-y border-[#dce1d9] bg-[#edf1e8] py-14 md:py-20 lg:py-24"
      >
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <h2
                id="solution-heading"
                className="max-w-xs text-3xl leading-[1.15] tracking-tight sm:text-4xl"
              >
                <CmsText>The Casilica approach.</CmsText>
              </h2>
            </div>
            <div
              className={`grid min-w-0 gap-9 lg:col-span-9 ${application.generalRecommendation ? "xl:grid-cols-[1.2fr_1fr] xl:gap-12" : ""}`}
            >
              <div>
                <p className="text-lg leading-8 md:text-xl md:leading-9">
                  <CmsText>{application.howWeAddressIt}</CmsText>
                </p>
                <Link
                  href="/contact"
                  className={`group text-primary mt-7 inline-flex min-h-11 items-center gap-5 text-sm font-medium ${focus}`}
                >
                  <CmsText>Speak with an application engineer</CmsText>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
              {application.generalRecommendation && (
                <aside
                  aria-labelledby="conditions-heading"
                  className="border-primary self-start border-t-2 bg-[#fafbf7] p-6 sm:p-8"
                >
                  <h3
                    id="conditions-heading"
                    className={`${eyebrowClassName} text-primary`}
                  >
                    <CmsText>Recommended conditions</CmsText>
                  </h3>
                  <p className="mt-5 text-xl leading-8 font-medium tracking-tight">
                    <CmsText>{application.generalRecommendation}</CmsText>
                  </p>
                  <div className="border-primary/15 mt-7 border-t pt-5">
                    <Link
                      href="/tools"
                      className={`text-primary inline-flex min-h-10 items-center gap-3 text-xs ${focus}`}
                    >
                      <CmsText>Open psychrometric calculator</CmsText>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </div>
      </section>

      {recommendedProducts.length > 0 && (
        <section
          id="recommended-equipment"
          aria-labelledby="equipment-heading"
          className="scroll-mt-16 py-14 md:py-20 lg:py-24"
        >
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <h2
                id="equipment-heading"
                className="max-w-xl text-3xl leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
              >
                <CmsText>Engineered for the job.</CmsText>
              </h2>
              <Link
                href="/products"
                className={`text-primary inline-flex min-h-11 items-center gap-3 text-sm ${focus}`}
              >
                <CmsText>All equipment</CmsText>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-9 grid gap-x-7 gap-y-10 md:mt-12 md:grid-cols-3 lg:gap-x-10">
              {recommendedProducts.map((product) => (
                <Link
                  key={product.title}
                  href={product.href}
                  className={`group flex min-w-0 flex-col ${focus}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#eef0e9]">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 767px) 90vw, 30vw"
                      className="object-contain p-8 transition-transform duration-500 motion-safe:group-hover:scale-[1.04] sm:p-10"
                    />
                    <span
                      aria-hidden="true"
                      className="border-primary/20 text-primary group-hover:bg-primary absolute top-4 right-4 flex size-9 items-center justify-center rounded-full border bg-[#fafaf7] transition-colors group-hover:text-white"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-b border-[#dce1d9] pt-5 pb-6">
                    <h3 className="group-hover:text-primary max-w-sm text-xl leading-7 font-medium tracking-tight transition-colors">
                      <CmsText>{product.title}</CmsText>
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-600">
                      <CmsText>{product.description}</CmsText>
                    </p>
                    <span className="text-primary mt-auto flex items-center gap-3 pt-5 text-xs font-medium">
                      <CmsText>View specifications</CmsText>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="related-applications"
        aria-labelledby="related-heading"
        className="scroll-mt-16 border-t border-[#dce1d9] bg-white py-14 md:py-20"
      >
        <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-4">
            <h2
              id="related-heading"
              className="max-w-xs text-3xl leading-[1.15] tracking-tight sm:text-4xl"
            >
              <CmsText>Different processes. The same precision.</CmsText>
            </h2>
            <Link
              href="/industries"
              className={`text-primary mt-6 inline-flex min-h-11 items-center gap-3 text-sm ${focus}`}
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <CmsText>All industries & applications</CmsText>
            </Link>
          </div>
          <div className="border-t border-[#dce1d9] lg:col-span-8">
            {relatedApps.map((related, index) => (
              <Link
                key={related.slug}
                href={`/applications/${related.slug}`}
                className={`group hover:text-primary grid grid-cols-[1.5rem_1fr_1.5rem] items-center gap-3 border-b border-[#dce1d9] py-5 transition-colors sm:gap-6 sm:py-6 ${focus}`}
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-zinc-400"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="mb-1 text-[11px] text-zinc-500">
                    <CmsText>{related.category}</CmsText>
                  </p>
                  <h3 className="text-lg leading-snug font-medium tracking-tight sm:text-2xl">
                    <CmsText>{related.title}</CmsText>
                  </h3>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="application-contact-heading"
        className="border-t border-[#dce1d9] bg-[#e9eee3] py-14 md:py-20"
      >
        <div
          className={`${container} flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-20`}
        >
          <div className="max-w-2xl">
            <h2
              id="application-contact-heading"
              className="max-w-xl text-3xl leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl"
            >
              <CmsText>Tell us what your process needs.</CmsText>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-zinc-600">
              <CmsText>{application.cta}</CmsText>
            </p>
          </div>
          <Link
            href="/contact"
            className={`group bg-primary hover:bg-primary-dark inline-flex min-h-14 shrink-0 items-center gap-8 rounded-full py-4 pr-5 pl-7 text-sm font-medium text-white transition-colors ${focus}`}
          >
            <CmsText>Talk to our engineers</CmsText>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
