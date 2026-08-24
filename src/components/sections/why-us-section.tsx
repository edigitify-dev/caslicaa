"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BadgeCheck, ClipboardCheck, Clock, Wrench } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const features = [
  {
    icon: BadgeCheck,
    category: "Certification",
    title: "AHRI-certified cooling coils",
    description:
      "Our cooling coils carry AHRI certification, so performance figures are independently verified, not just claimed on a datasheet.",
  },
  {
    icon: ClipboardCheck,
    category: "Process",
    title: "Stringent quality control",
    description:
      "Every panel and unit goes through documented inspection before dispatch — the same checkpoint discipline we hold our own engineering team to.",
  },
  {
    icon: Wrench,
    category: "Aftercare",
    title: "Preventive maintenance & AMCs",
    description:
      "We stay on after commissioning. Scheduled preventive maintenance and AMC coverage keep systems running at the efficiency they were designed for.",
  },
  {
    icon: Clock,
    category: "Response",
    title: "Service within 48 hours",
    description:
      "Once an enquiry is raised, service response follows within 48 hours — and spare parts are kept available, not back-ordered.",
  },
];

const FeatureCard = ({ feature, index }: { feature: any; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex h-full flex-col justify-between rounded-3xl border border-primary/10 bg-white/80 p-6 shadow-xl backdrop-blur-md transition-all hover:bg-white"
    >
      {/* Glow Effect */}
      <div
        className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-primary opacity-0 blur-xl transition-all duration-500 group-hover:opacity-10"
      />

      <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
        <div
          className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20"
        >
          <feature.icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-primary/70">
          {feature.category}
        </span>
        <h3 className="mb-2 text-lg font-bold tracking-tight text-zinc-900">
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600">
          {feature.description}
        </p>
      </div>

      <div className="relative z-10 mt-8" style={{ transform: "translateZ(30px)" }}>
        <div className="h-[2px] w-12 rounded-full bg-zinc-200 transition-all duration-500 group-hover:w-full group-hover:bg-primary" />
      </div>
    </motion.div>
  );
};

export function WhyUsSection() {
  return (
    <section className="relative z-10 overflow-hidden rounded-t-[2.5rem] border-t border-black/5 bg-white px-6 py-16 md:px-12 md:py-20 lg:px-24 lg:py-24 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.15)] sm:rounded-t-[4rem]">
      {/* Animated Background Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[128px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-dark/10 blur-[128px]"
      />

      <div className="relative z-10 mx-auto max-w-[1800px]">
        <Reveal className="mb-12 md:mb-14 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.2]">
            Why Choose{" "}
            <span className="text-primary">
              Casilica
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600">
            Built on decades of engineering discipline, pioneering energy
            efficiency, and a commitment to world-class manufacturing standards.
          </p>
        </Reveal>

        <div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: 2000 }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
