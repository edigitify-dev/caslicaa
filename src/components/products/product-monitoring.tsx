import { CmsText, CmsLink as Link } from "@/components/cms/content";

import {
  ArrowRight,
  BarChart3,
  Bell,
  Cloud,
  LayoutDashboard,
  PieChart,
  SlidersHorizontal,
} from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";

// Where the "Explore the software" button goes. Change to your software page.
export const MONITORING_SOFTWARE_HREF = "/contact";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

// ─────────────────────────────────────────────────────────────────────────────
// Dark green "Integrated with Our Monitoring Software" banner
// ─────────────────────────────────────────────────────────────────────────────

// Dashboard screenshot shown on the right. Drop the file at
// public/products/monitoring-dashboard.png (or change this path).
export const MONITORING_PREVIEW_SRC = "/products/monitoringDashboard.png";

export function MonitoringBanner({ className = "" }: { className?: string }) {
  return (
    <section
      aria-labelledby="monitoring-heading"
      className={`relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(120%_160%_at_85%_100%,#146b53_0%,#0b4636_45%,#082f26_100%)] text-white shadow-[0_30px_60px_-30px_rgba(8,47,38,0.8)] ${className}`}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-0">
        <div className="px-6 pt-8 sm:px-10 lg:py-10 lg:pr-0 lg:pl-12">
          <p className="flex items-center gap-3 text-[15px] font-medium text-white">
            <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-600/60 text-emerald-100">
              <LayoutDashboard className="size-[18px]" aria-hidden="true" />
            </span>
            <CmsText>Integrated with Our Monitoring Software</CmsText>
          </p>

          <h2
            id="monitoring-heading"
            className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.035em]"
          >
            <CmsText>Real-time Monitoring</CmsText>
            <br />
            <span className="text-[#5fe3b0]">
              <CmsText>for Better Control.</CmsText>
            </span>
          </h2>

          <p className="mt-4 max-w-[30rem] text-base leading-[1.55] text-white/85">
            <CmsText>
              Track performance, control settings and get instant alerts from
              anywhere. Optimize efficiency and ensure continuous, reliable
              operation with our advanced software platform.
            </CmsText>
          </p>

          <Link
            href={MONITORING_SOFTWARE_HREF}
            className={`group mt-6 inline-flex min-h-14 items-center gap-4 rounded-full bg-white px-8 text-[15px] font-semibold text-[#0a3a2d] transition-colors hover:bg-[#e2eee7] focus-visible:outline-white ${focus}`}
          >
            <CmsText>Explore the software</CmsText>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Dashboard preview (image supplied separately) */}
        <div className="relative mx-4 mb-6 aspect-[16/9] sm:mx-8 lg:m-0 lg:aspect-auto lg:h-full lg:min-h-[17rem]">
          <Image
            src={MONITORING_PREVIEW_SRC}
            alt="Dehumidifier control dashboard showing live monitoring data"
            fill
            sizes="(max-width: 1023px) 90vw, 55vw"
            className="object-contain object-right"
          />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Five-column feature strip shown under the hero
// ─────────────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: BarChart3,
    title: "Real-time Monitoring",
    text: "Track key parameters and performance data live.",
  },
  {
    icon: SlidersHorizontal,
    title: "Remote Control",
    text: "Manage settings from anywhere.",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    text: "Get notified about critical events and maintenance.",
  },
  {
    icon: PieChart,
    title: "Performance Analytics",
    text: "Optimize efficiency with detailed insights.",
  },
  {
    icon: Cloud,
    title: "Secure & Reliable",
    text: "Cloud-based with enterprise grade security.",
  },
];

export function MonitoringFeatures() {
  return (
    <section
      aria-label="Monitoring software features"
      className="border-t border-zinc-100 bg-white"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-16 lg:py-10 xl:px-20">
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-zinc-200">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-start gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#0f4a3a] shadow-sm">
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-sm font-semibold text-zinc-900">
                  <CmsText>{title}</CmsText>
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-zinc-500">
                  <CmsText>{text}</CmsText>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
