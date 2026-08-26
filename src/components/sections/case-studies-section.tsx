"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Activity, ArrowUpRight, Battery, Leaf } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";

const caseStudies = [
  {
    slug: "geltec-bangalore",
    icon: Activity,
    industry: "Pharma · Softgel Capsules",
    title: "Geltec, Bangalore",
    subtitle: "Multiple installations",
    description:
      "Dehumidifiers and AHUs maintain designed temperature, humidity and positive pressure with filtered air across a 19,500 cu. ft. production block for softgel capsule manufacturing, a process where room conditions are critical.",
    highlightTitle: "Client-confirmed",
    highlightDesc: "Repeat orders placed for additional areas",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    slug: "li-ion-electrode-dry-room",
    icon: Battery,
    industry: "Battery · Dry Room",
    title: "Li-ion electrode line",
    subtitle: "System configuration pending",
    description:
      "Placeholder: describe dew point requirement and system configuration. Precise moisture control is critical for preventing lithium degradation during the manufacturing process.",
    highlightTitle: "Dew point",
    highlightDesc: "-[XX]°C",
    color: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
  },
  {
    slug: "rajnigandha-tobacco-katha",
    icon: Leaf,
    industry: "Tobacco & Katha Manufacturing",
    title: "Rajnigandha",
    subtitle: "Humidity control for Katha & tobacco",
    description:
      "High humidity was causing moisture absorption, spoilage and loss of aroma in storage and processing rooms. We ran a site inspection and moisture load calculation, then installed a custom industrial dehumidifier sized for the space.",
    highlightTitle: "Client-confirmed",
    highlightDesc: "Spoilage and wastage dropped significantly; shelf life extended",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
  },
];

const CaseStudyCard = ({ study, index }: { study: any; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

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
      className="group relative flex h-full flex-col justify-between rounded-3xl border border-zinc-200/50 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]"
    >
      {/* Background Gradient on Hover */}
      <div
        className={`absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${study.color}`}
      />

      {/* Whole card is clickable */}
      <Link
        href={`/case-studies/${study.slug}`}
        className="absolute inset-0 z-20"
        aria-label={`Read the ${study.title} case study`}
      />

      <div style={{ transform: "translateZ(30px)" }}>
        <div className="mb-6 flex items-center justify-between">
          <div
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${study.iconBg} ${study.iconColor} shadow-sm`}
          >
            <study.icon className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
            {study.industry}
          </span>
        </div>

        <h3 className="mb-1 text-xl font-bold tracking-tight text-zinc-900">
          {study.title}
        </h3>
        <p className="mb-6 text-sm font-medium text-primary">
          {study.subtitle}
        </p>
        <p className="mb-8 text-sm leading-relaxed text-zinc-600">
          {study.description}
        </p>
      </div>

      <div
        className="relative mt-auto rounded-2xl bg-zinc-50 p-5 border border-zinc-100 transition-colors group-hover:bg-white/50"
        style={{ transform: "translateZ(40px)" }}
      >
        <span className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
          {study.highlightTitle}
        </span>
        <span className="block text-sm font-semibold text-zinc-900">
          {study.highlightDesc}
        </span>
      </div>

      <div className="relative mt-5 flex items-center gap-2 text-sm font-bold text-primary" style={{ transform: "translateZ(30px)" }}>
        Read case study
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
    </motion.div>
  );
};

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="relative z-10 overflow-hidden bg-zinc-50/50 px-6 py-24 md:px-12 md:py-32 lg:px-24">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="relative z-10 mx-auto max-w-[1400px]">
        <Reveal className="mb-16 md:mb-20 text-center">
         
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
            Real Project <span className="text-primary">Data</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-zinc-600">
            Case studies highlighting client names, precise RH targets, and before/after energy figures. We deliver on what we design.
          </p>
        </Reveal>

        <div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 2000 }}
        >
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.title} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
