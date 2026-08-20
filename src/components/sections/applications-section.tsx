"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const applications = [
  {
    category: "Environmental Control",
    title: "Condensation Prevention",
    description: "Protect cold storage, AHU ductwork, and cold rooms from moisture forming below dew points.",
    image: "/applications/condensation.jpg",
    className: "md:col-span-8 md:row-span-2",
    initialAnimation: { opacity: 0, x: -100, y: 0 }, // Slide from left
  },
  {
    category: "Environmental Control",
    title: "Corrosion & Rust Control",
    description: "Prevent oxidation in electrical panels, aviation components, and marine compartments.",
    image: "/applications/corrosion.jpg",
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 0, y: -100 }, // Slide from top
  },
  {
    category: "Process Application",
    title: "Product Drying",
    description: "Controlled drying to exact moisture targets for food, pharma, and chemical products.",
    image: "/applications/drying.jpg",
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 100, y: 0 }, // Slide from right
  },
  {
    category: "Environmental Control",
    title: "Mould & Mildew Prevention",
    description: "Eliminate the moisture needed for fungus to establish in archival and food storage.",
    image: "/applications/mould.jpg",
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: -100, y: 100 }, // Slide from bottom-left
  },
  {
    category: "Process Application",
    title: "Moisture Regain Prevention",
    description: "Protect hygroscopic materials like cocoa and spices after initial drying.",
    image: "/applications/moisture.jpg",
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 0, y: 100 }, // Slide from bottom
  },
  {
    category: "Process Application",
    title: "Ultra-Low Dew Point Drying",
    description: "Sustained −40°C dew points for lithium battery and dry room assembly.",
    image: "/applications/ultra-low.jpg",
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 100, y: 100 }, // Slide from bottom-right
  },
];

export function ApplicationsSection() {
  return (
    <section id="applications" className="relative bg-zinc-50 py-24 lg:py-32 overflow-hidden border-t border-black/5">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-4xl">
          <Reveal>
            <motion.div
              className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-white/80 backdrop-blur-md px-4 py-2 text-sm font-bold text-primary shadow-sm"
            >
              <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              Applications
            </motion.div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-black text-zinc-900 tracking-tight leading-[1.1] mb-6">
              Start with the problem, <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">not the product.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-2xl font-medium">
              Most moisture issues trace back to a small set of root causes. Here's each one, and the industries where it shows up most.
            </p>
          </Reveal>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[300px] md:auto-rows-[320px] gap-4 md:gap-6">
          {applications.map((app, index) => (
            <motion.div
              key={app.title}
              initial={app.initialAnimation}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15, 
                ease: [0.16, 1, 0.3, 1] // Custom spring-like easing for a premium feel
              }}
              className={`group relative flex flex-col overflow-hidden rounded-[2rem] bg-white border border-black/5 shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 ${app.className}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={app.image}
                  alt={app.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              {/* Gradient Overlays */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-900/90 via-zinc-900/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-multiply opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Content */}
              <div className="relative z-20 flex flex-1 flex-col justify-between p-8 md:p-10">
                {/* Category Pill */}
                <div className="flex items-start justify-between">
                  <span className="inline-block rounded-full bg-white/20 backdrop-blur-md border border-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    {app.category}
                  </span>
                  
                  {/* Hover Arrow */}
                  <div className="flex h-10 w-10 shrink-0 -translate-y-4 translate-x-4 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-lg transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="mt-auto transition-transform duration-500 ease-out group-hover:-translate-y-2">
                  <h4 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                    {app.title}
                  </h4>
                  
                  {/* Reveal Description on Hover */}
                  <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-zinc-300 font-medium text-sm md:text-base leading-relaxed mt-0 group-hover:mt-3 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100 drop-shadow-sm">
                      {app.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Footer CTA */}
        <Reveal delay={0.4}>
          <div className="mt-16 md:mt-24 flex flex-col md:flex-row items-center justify-between border-t border-black/10 pt-10">
             <p className="text-lg font-bold text-zinc-700 mb-6 md:mb-0">
               Not seeing your specific problem?
             </p>
            <button className="group relative flex items-center gap-2 rounded-full bg-white border border-primary/20 px-8 py-4 text-sm font-bold text-primary shadow-sm transition-all hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Ask us to assess your facility <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
