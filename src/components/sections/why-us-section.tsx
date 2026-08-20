"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Factory, Globe2, Wrench, Zap } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const features = [
  {
    icon: Globe2,
    title: "Global Manufacturing Leadership",
    description:
      "One of the world's leading manufacturers of industrial dehumidification, air cooling, and air-conditioning equipment.",
  },
  {
    icon: Wrench,
    title: "Custom Engineering",
    description:
      "Customized and engineered solutions in the field of Dehumidification Systems for stringent moisture control.",
  },
  {
    icon: Zap,
    title: "R&D & Energy Efficiency",
    description:
      "Continuous R&D efforts deliver disruptive technologies that save substantial energy.",
  },
  {
    icon: Factory,
    title: "State-of-the-Art Facilities",
    description:
      "Two pre-engineered, world-class manufacturing factories in Delhi NCR, India.",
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
    <section className="relative z-10 overflow-hidden rounded-t-[2.5rem] border-t border-black/5 bg-white px-6 py-16 md:py-20 lg:py-24 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.15)] sm:rounded-t-[4rem]">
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

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal className="mb-12 md:mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-white/80 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm backdrop-blur-sm"
          >
            <span className="bg-primary mr-2 flex h-2 w-2 rounded-full" />
            The Casilica Advantage
          </motion.div>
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
