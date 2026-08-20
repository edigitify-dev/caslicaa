"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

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
    <section className="from-primary-light via-primary-light/40 to-background relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center gap-6 overflow-hidden bg-linear-to-b px-6 py-16 text-center">
      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/60 blur-3xl"
        animate={{ x: [0, 30, -10, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="bg-primary/25 absolute -right-24 -bottom-24 h-96 w-96 rounded-full blur-3xl"
        animate={{ x: [0, -25, 15, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.span
        custom={0}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="bg-background/90 text-primary relative rounded-full px-4 py-1 text-xs font-medium tracking-wide uppercase shadow-sm"
      >
        Industrial Climate Control
      </motion.span>

      <motion.h1
        custom={0.1}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="from-primary to-primary-dark relative max-w-3xl bg-linear-to-r bg-clip-text text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl"
      >
        Dehumidification, Air Cooling &amp; Air-Conditioning Equipment
      </motion.h1>

      <motion.p
        custom={0.2}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="relative max-w-2xl text-lg text-zinc-600"
      >
        {siteConfig.description}
      </motion.p>

      <motion.div
        custom={0.3}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="relative flex gap-3"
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
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Learn More
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
