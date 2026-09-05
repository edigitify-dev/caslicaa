"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// Placeholder — swap for the real video link once it's provided.
const YOUTUBE_HREF = "https://www.youtube.com";

type HeroSlide = {
  image: string;
  alt: string;
  objectPosition?: string;
  href?: string;
  external?: boolean;
  label?: string;
  eyebrow: string;
  headline: string[];
  description: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/new/ChatGPT Image Sep 5, 2026 at 04_32_49 PM.png",
    alt: "Casilica industrial desiccant dehumidification manufacturing facility",
    objectPosition: "object-center",
    href: "/products",
    label: "View products",
    eyebrow: "Complete Systems",
    headline: ["Precise humidity control.", "Efficiently engineered."],
    description:
      "From desiccant and refrigerant dehumidifiers to humidifiers, AHUs, and drying systems, we engineer complete humidity-control solutions that keep your processes exactly where they need to be.",
  },
  {
    image: "/new/factory.png",
    alt: "Casilica state-of-the-art manufacturing facility floor",
    href: "/about",
    label: "Explore Manufacturing",
    eyebrow: "In-House Manufacturing",
    headline: ["Built in-house,", "end to end."],
    description:
      "Every unit is fabricated, assembled and tested at our own pre-engineered facilities, so quality stays strictly in our hands from initial design to final dispatch.",
  },
  {
    image: "/new/lithium.png",
    alt: "Lithium-ion battery dry room ultra-low dew point dehumidification system",
    href: "/applications/ultra-low-dew-point-drying",
    label: "Explore Dry Rooms",
    eyebrow: "Dry Room Technology",
    headline: ["Ultra-low dew point", "solutions for EV & Battery."],
    description:
      "Sustained −40°C dew point control engineered for lithium battery dry rooms and sensitive pharmaceutical cleanrooms.",
  },
  {
    image: "/new/moisture.png",
    alt: "Precision moisture control and desiccant drying system",
    href: "/applications/moisture-regain-prevention",
    label: "Explore Applications",
    eyebrow: "Process Dehumidification",
    headline: ["Engineered for your", "exact humidity load."],
    description:
      "No off-the-shelf guesswork. Every system is sized and configured for your facility's actual thermal load, layout, and process requirements.",
  },
];

const SLIDE_INTERVAL = 5500;

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[index];

  const backgroundImage = (
    <Image
      src={slide.image}
      alt={slide.alt}
      fill
      priority={index === 0}
      className={cn("object-cover", slide.objectPosition ?? "object-center")}
      sizes="100vw"
    />
  );

  return (
    <section
      className="relative flex min-h-screen w-full items-center overflow-hidden py-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence>
        <motion.div
          key={slide.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {slide.href ? (
            <Link
              href={slide.href}
              target={slide.external ? "_blank" : undefined}
              rel={slide.external ? "noopener noreferrer" : undefined}
              aria-label={slide.label}
              className="absolute inset-0 block"
            >
              {backgroundImage}
              {slide.external && (
                <span className="absolute right-16 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 p-5 backdrop-blur-sm transition-transform duration-300 hover:scale-110 lg:flex">
                  <Play className="h-6 w-6 fill-white text-white" />
                </span>
              )}
            </Link>
          ) : (
            backgroundImage
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] px-6 md:px-12 lg:px-24">
        <div className="flex w-full max-w-2xl flex-col items-start gap-6 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.image}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-col gap-4"
            >
              <span
                className="text-xs font-bold uppercase tracking-[0.2em] text-white"
                style={{ textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}
              >
                {slide.eyebrow}
              </span>
              <h1
                className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
                style={{ textShadow: "0 2px 16px rgba(0,0,0,0.65)" }}
              >
                {slide.headline.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < slide.headline.length - 1 && <br />}
                  </span>
                ))}
              </h1>
              <p
                className="max-w-md text-base text-zinc-100"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.55)" }}
              >
                {slide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#products"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                Explore Products
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#about"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "border-white text-white hover:bg-white/10",
                )}
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60",
            )}
          />
        ))}
      </div>
    </section>
  );
}
