"use client";

import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Play } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  LANGUAGE_EVENT,
  getStoredLanguage,
  isSiteLanguage,
} from "@/lib/language";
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
  eyebrow?: string;
  headline: string[];
  description: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/home/hero.png",
    alt: "Casilica dehumidification units staged for dispatch at the manufacturing facility",
    objectPosition: "object-[75%_center]",
    href: "/products",
    label: "View products",
    headline: ["Precise humidity control.", "Efficiently engineered."],
    description:
      "From desiccant and refrigerant dehumidifiers to humidifiers, AHUs, and drying systems, we engineer complete humidity-control solutions that keep your processes exactly where they need to be.",
  },
  // {
  //   image: "/product/IMG_1149.png",
  //   alt: "Casilica dehumidification systems in production — watch the video",
  //   href: YOUTUBE_HREF,
  //   external: true,
  //   label: "Watch on YouTube",
  //   eyebrow: "See It In Action",
  //   headline: ["Inside the plant.", "Watch how it's built."],
  //   description:
  //     "A quick look at how Casilica systems come together, from fabrication to final testing before dispatch.",
  // },
  // {
  //   image: "/product/IMG_1233.png",
  //   alt: "Casilica manufacturing facility floor",
  //   eyebrow: "Manufacturing",
  //   headline: ["Built in-house,", "end to end."],
  //   description:
  //     "Every unit is fabricated, assembled and tested at our own facility, so quality stays in our hands from the first weld to final dispatch.",
  // },
  // {
  //   image: "/product/IMG_1296.png",
  //   alt: "Casilica engineering and assembly line",
  //   eyebrow: "Engineering",
  //   headline: ["Engineered for", "the room you have."],
  //   description:
  //     "No off-the-shelf guesswork. Every system is sized and configured for your facility's actual load, layout and process.",
  // },
  // {
  //   image: "/product/IMG_1369.png",
  //   alt: "Casilica dehumidification equipment ready for deployment",
  //   eyebrow: "Ready to Deploy",
  //   headline: ["From our floor", "to your facility."],
  //   description:
  //     "Systems staged, tested and ready for dispatch across India, built to run reliably from day one.",
  // },
];

const SLIDE_INTERVAL = 5500;

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    setIsArabic(getStoredLanguage() === "ar");
    const onLanguageChange = (event: Event) => {
      const code = (event as CustomEvent<string>).detail;
      const next = isSiteLanguage(code) ? code : getStoredLanguage();
      setIsArabic(next === "ar");
    };
    window.addEventListener(LANGUAGE_EVENT, onLanguageChange);
    return () => window.removeEventListener(LANGUAGE_EVENT, onLanguageChange);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const heroImageSrc = isArabic ? "/home/hero-ar.webp" : slide.image;
  const desktopObjectPosition = isArabic
    ? "object-[25%_center]"
    : (slide.objectPosition ?? "object-center");
  const mobileObjectPosition = isArabic
    ? "object-[30%_center]"
    : "object-[70%_center]";

  const backgroundImage = (
    <Image
      src={heroImageSrc}
      alt={slide.alt}
      fill
      priority={index === 0}
      unoptimized={isArabic}
      className={cn("object-cover", desktopObjectPosition)}
      sizes="100vw"
    />
  );

  return (
    <section
      className="bg-primary-dark relative flex w-full flex-col justify-start overflow-hidden pt-[var(--site-header-height)] pb-12 md:min-h-svh md:flex-row md:items-center md:pt-[calc(var(--site-header-height)+4rem)] md:pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Mobile-only uncropped hero visual stage */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:hidden">
        <AnimatePresence initial={false}>
          <motion.div
            data-motion-reveal=""
            key={`mobile-${heroImageSrc}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <Image
              src={heroImageSrc}
              alt={slide.alt}
              fill
              priority={index === 0}
              unoptimized={isArabic}
              className={cn("object-cover", mobileObjectPosition)}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        <div className="from-primary-dark/60 pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b to-transparent" />
        <div className="from-primary-dark via-primary-dark/30 pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t to-transparent" />
      </div>

      {/* Desktop full-bleed background */}
      <div className="hidden md:block">
        <AnimatePresence initial={false}>
          <motion.div
            data-motion-reveal=""
            key={heroImageSrc}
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
                  <span className="absolute top-1/2 right-16 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 p-5 backdrop-blur-sm transition-transform duration-300 hover:scale-110 lg:flex">
                    <Play className="h-6 w-6 fill-white text-white" />
                  </span>
                )}
              </Link>
            ) : (
              backgroundImage
            )}
          </motion.div>
        </AnimatePresence>

        <div
          className={cn(
            "absolute inset-0 to-transparent",
            isArabic
              ? "bg-linear-to-l from-black/55 via-black/25"
              : "bg-linear-to-r from-black/50 via-black/25",
          )}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] px-5 pt-2 sm:px-6 md:px-12 md:pt-0 lg:px-24">
        <div className="flex w-full max-w-2xl flex-col items-start gap-5 text-start sm:gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              data-motion-reveal=""
              key={slide.image}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-col gap-4"
            >
              {slide.eyebrow && (
                <span
                  className="text-xs font-bold tracking-[0.2em] text-white uppercase"
                  style={{ textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}
                >
                  <CmsText>{slide.eyebrow}</CmsText>
                </span>
              )}
              <h1
                className="text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
                style={{ textShadow: "0 2px 16px rgba(0,0,0,0.65)" }}
              >
                {slide.headline.map((line, i) => (
                  <span key={line}>
                    <CmsText>{line}</CmsText>
                    {i < slide.headline.length - 1 && <br />}
                  </span>
                ))}
              </h1>
              <p
                className="max-w-md text-sm leading-relaxed text-zinc-100 sm:text-base"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.55)" }}
              >
                <CmsText>{slide.description}</CmsText>
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#products"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto",
                )}
              >
                <CmsText>Explore Products</CmsText>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#about"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full border-white text-white hover:bg-white/10 sm:w-auto",
                )}
              >
                <CmsText>Learn More</CmsText>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      {HERO_SLIDES.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index
                  ? "w-8 bg-white"
                  : "w-1.5 bg-white/40 hover:bg-white/60",
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
