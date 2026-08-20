"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const textVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  }),
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden px-6 py-12 sm:px-12 lg:px-20">
      <Image
        src="/product/hero.JPG"
        alt="Casilica dehumidification units staged for dispatch at the manufacturing facility"
        fill
        priority
        className="object-cover object-[75%_center]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/55 to-black/15" />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20" />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-start gap-6 text-left">
        <motion.span
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="bg-background/90 text-primary rounded-full px-4 py-1 text-xs font-medium tracking-wide uppercase shadow-sm"
        >
          Industrial Climate Control
        </motion.span>

        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          Dehumidification, Air Cooling
          <br />
          &amp; Air-Conditioning Equipment
        </motion.h1>

        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="max-w-md text-base text-zinc-200"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="flex gap-3"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
