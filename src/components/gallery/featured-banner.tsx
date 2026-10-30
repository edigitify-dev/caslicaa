import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import {
  ArrowUpRight,
  BarChart3,
  ShieldCheck,
  TrendingDown,
  Zap,
} from "lucide-react";

const features = [
  { icon: Zap, label: "Higher efficiency" },
  { icon: ShieldCheck, label: "Reliable performance" },
  { icon: TrendingDown, label: "Lower lifecycle cost" },
];

export function GalleryFeatured() {
  return (
    <section
      aria-labelledby="gallery-featured-heading"
      className="bg-white px-5 pt-4 pb-14 sm:px-6 md:px-12 md:pb-20 lg:px-24"
    >
      <div className="relative mx-auto max-w-[1608px] overflow-hidden rounded-3xl bg-[#102c26] shadow-[0_24px_70px_-30px_rgba(16,44,38,0.35)] md:min-h-[430px] md:rounded-[2rem]">
        {/* Product image — fades into the green copy surface */}
        <div className="absolute inset-x-0 top-0 aspect-3/2 lg:inset-y-0 lg:left-auto lg:aspect-auto lg:h-full lg:w-[58%]">
          <Image
            src="/product/cta-dehumidifier-ai-v1.webp"
            alt="Casilica CCD-60 industrial dehumidifier in a green studio setting"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#102c26]/5 to-[#102c26] lg:bg-linear-to-r lg:from-[#102c26] lg:via-[#102c26]/10 lg:to-transparent" />
        </div>

        {/* Badge */}
        <div className="absolute right-5 bottom-5 hidden items-center gap-3 rounded-2xl bg-[#17382f]/95 px-4 py-3 shadow-lg backdrop-blur-md sm:flex md:right-8 md:bottom-8">
          <BarChart3
            aria-hidden="true"
            className="h-5 w-5 text-[#b8d4c9]"
            strokeWidth={1.75}
          />
          <span className="text-xs leading-tight font-medium text-white">
            <CmsText>Engineered</CmsText>
            <br />
            <CmsText>for performance</CmsText>
          </span>
        </div>

        {/* Copy */}
        <div className="relative flex min-h-[430px] flex-col items-start px-7 pt-[62%] pb-9 sm:px-10 lg:w-[58%] lg:justify-center lg:px-16 lg:py-14">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase">
            <span className="h-px w-8 bg-white/50" />
            <CmsText>Featured product</CmsText>
          </div>

          <h2
            id="gallery-featured-heading"
            className="mt-5 text-[clamp(2.4rem,4.2vw,4.2rem)] leading-[1.06] font-medium tracking-[-0.05em] text-white"
          >
            <CmsText>Better air.</CmsText>
            <br />
            <span className="text-[#b8d4c9]">
              <CmsText>Built around you.</CmsText>
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            <CmsText>
              Advanced dehumidification systems designed for industrial
              applications, combining engineering expertise with proven
              reliability.
            </CmsText>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
            <Link
              href="/contact"
              className="group inline-flex min-h-14 items-center gap-5 rounded-full bg-white py-2 pr-2 pl-6 text-sm font-semibold text-[#102c26] transition-colors hover:bg-[#e2eee7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CmsText>Explore the selection tool</CmsText>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102c26] text-white">
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  strokeWidth={1.5}
                />
              </span>
            </Link>
            <Link
              href="https://casilica.com/casix/public/login"
              className="inline-flex min-h-11 items-center gap-2 border-b border-white/25 text-xs font-medium text-white/80 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CmsText>Talk to our expert</CmsText>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            {features.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-xs font-medium text-white/80"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-[#b8d4c9]"
                    strokeWidth={1.75}
                  />
                </span>
                <CmsText>{label}</CmsText>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
