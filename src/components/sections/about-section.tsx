"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { CurtainReveal } from "@/components/motion/curtain-reveal";
import { SlideIn } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-black/10 px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-1">
          <SlideIn>
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              About Casilica
            </span>
          </SlideIn>

          <SlideIn delay={0.1}>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Engineered for Efficiency
            </h2>
          </SlideIn>

          <SlideIn delay={0.2}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-600">
              {siteConfig.about}
            </p>
          </SlideIn>
        </div>

        <div className="order-1 lg:order-2">
          <CurtainReveal
            delay={0.15}
            className="aspect-4/5 w-full rounded-2xl shadow-xl"
          >
            <motion.div
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src="/images/about-equipment.jpg"
                alt="Casilica industrial climate control equipment"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </motion.div>
          </CurtainReveal>
        </div>
      </div>
    </section>
  );
}
