import { CmsText } from "@/components/cms/content";
import { CmsImage as Image } from "@/components/cms/content";
import { MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";

type HeroStat = {
  value: number;
  suffix: string;
  unit: string;
  caption: string;
  // Placeholder photos - swap these paths for the final images later.
  image: string;
};

const heroStats: HeroStat[] = [
  {
    value: 12,
    suffix: "+",
    unit: "Years",
    caption: "Dedicated Casilica Brand",
    image: "/new/glass.png",
  },
  {
    value: 40,
    suffix: "+",
    unit: "Years",
    caption: "Group Engineering Heritage",
    image: "/new/lithium.png",
  },
  {
    value: 2,
    suffix: "",
    unit: "Plants",
    caption: "Pre-Engineered Facilities",
    image: "/new/factory.png",
  },
  {
    value: 100,
    suffix: "%",
    unit: "In-house",
    caption: "Manufacturing",
    image: "/new/moisture.png",
  },
];

const dotStyle: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(148,163,184,0.5) 1.5px, transparent 1.5px)",
  backgroundSize: "14px 14px",
};

// Diagonal left edge only - the card's own rounded corners clip the photo.
const photoClip = "polygon(46% 0, 100% 0, 100% 100%, 0 100%)";

export function AboutHero() {
  return (
    <section
      className="relative overflow-hidden border-b border-zinc-200 pt-8 pb-16 md:pt-12 md:pb-20"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 100%)",
      }}
    >
      {/* dotted accent, top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-10 hidden h-24 w-48 opacity-70 lg:block"
        style={dotStyle}
      />

      <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Eyebrow */}
        <Reveal>
          <div className="mb-6 flex items-center gap-5">
            <span className="bg-primary h-px w-14" />
            <span className="text-primary text-xs font-semibold tracking-[0.3em] uppercase">
              <CmsText>Our Legacy</CmsText>
            </span>
          </div>
        </Reveal>

        {/* Heading + intro */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                <CmsText>Engineered for</CmsText>
                <CmsText> </CmsText>
                <span className="text-primary relative inline-block">
                  <CmsText>decades</CmsText>
                  <svg
                    aria-hidden
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                    className="absolute -bottom-3 left-0 h-4 w-[110%]"
                    fill="none"
                  >
                    <path
                      d="M4 14 C 60 4, 140 4, 290 10"
                      stroke="currentColor"
                      strokeOpacity="0.3"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M60 18 C 130 10, 200 10, 250 14"
                      stroke="currentColor"
                      strokeOpacity="0.18"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <CmsText>, not just dispatch.</CmsText>
              </h1>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <p className="border-zinc-300 text-base leading-relaxed text-zinc-500 md:text-lg lg:max-w-lg lg:border-l lg:pl-10">
                <CmsText>
                  Casilica applies over four decades of group engineering
                  heritage specifically to precision moisture control and
                  desiccant dehumidification.
                </CmsText>
              </p>
            </Reveal>
          </div>
        </div>

        {/* Stats: wavy connector with numbered dots + photo cards */}
        <div className="mt-14 md:mt-16">
          {/* connector (desktop only) */}
          <div aria-hidden className="relative mb-2 hidden h-20 lg:block">
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M80 50 C 150 -10, 260 -10, 330 50 C 400 110, 510 110, 580 50 C 650 -10, 760 -10, 830 50 C 900 110, 960 110, 1000 62"
                stroke="var(--primary)"
                strokeOpacity="0.25"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {heroStats.map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${i * 25 + 8}%` }}
              >
                <span className="bg-primary block h-3.5 w-3.5 rounded-full shadow-[0_0_0_9px_rgba(49,103,91,0.08)] ring-4 ring-white" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {heroStats.map((stat, i) => (
              <Reveal key={stat.caption} delay={0.1 + i * 0.08}>
                <div className="relative lg:px-3">
                  <div className="relative isolate h-[240px] [transform:translateZ(0)] overflow-hidden rounded-[28px] border border-zinc-200/70 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:h-[260px]">
                    {/* photo: diagonal edge, fades into the card */}
                    <div
                      className="absolute inset-y-0 right-0 w-[60%]"
                      style={{ clipPath: photoClip }}
                    >
                      <Image
                        src={stat.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 15vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/10 to-transparent" />
                    </div>

                    {/* content */}
                    <div className="relative z-10 flex h-full flex-col p-6 sm:p-7">
                      <div className="my-auto">
                        <div className="text-primary flex items-baseline text-5xl font-bold tracking-tight">
                          <AnimatedCounter value={stat.value} />
                          <CmsText>{stat.suffix}</CmsText>
                        </div>
                        <div className="mt-1 text-2xl font-medium text-zinc-900">
                          <CmsText>{stat.unit}</CmsText>
                        </div>
                        <span className="bg-primary/40 my-4 block h-px w-8" />
                        <p className="max-w-[9rem] text-[11px] leading-snug font-semibold tracking-[0.18em] text-zinc-600 uppercase">
                          <CmsText>{stat.caption}</CmsText>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* thin separator between cards */}
                  {i < heroStats.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-1/4 right-0 hidden h-1/2 w-px bg-zinc-200 lg:block"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Panoramic frame */}
        <Reveal delay={0.15}>
          <div className="relative isolate mt-12 aspect-[21/9] min-h-[320px] w-full [transform:translateZ(0)] overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-100 shadow-xl sm:min-h-[420px]">
            <Image
              src="/new/factory.png"
              alt="Casilica Heavy Industrial Dehumidifier Unit Assembly"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1800px"
            />

            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/60 bg-white/90 px-4 py-2 text-xs font-semibold text-zinc-900 shadow-sm backdrop-blur-md sm:top-6 sm:left-6">
              <MapPin className="text-primary h-3.5 w-3.5" />
              <CmsText>Delhi NCR Manufacturing Hub</CmsText>
            </div>

            <div className="absolute top-4 right-4 hidden items-center gap-4 rounded-full border border-white/15 bg-zinc-900/70 px-7 py-3.5 text-[11px] font-medium tracking-[0.25em] text-white uppercase backdrop-blur-md sm:top-6 sm:right-6 md:flex">
              <span className="h-px w-8 bg-white/50" />
              <CmsText>Built for a cleaner, drier tomorrow</CmsText>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
