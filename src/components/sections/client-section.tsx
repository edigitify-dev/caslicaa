"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const allClients = [
  "/client/Dwoxk6lW0AElJ2S 11.jpg",
  "/client/ITF_logo_JPG.jpg",
  "/client/l1.jpg",
  "/client/l2.jpg",
  "/client/l3.jpg",
  "/client/l4.jpg",
  "/client/l5.jpg",
  "/client/l6.jpg",
  "/client/l7.jpg",
  "/client/l8.jpg",
  "/client/l9.jpg",
  "/client/l10.jpg",
  "/client/l11.jpg",
  "/client/l12.jpg",
  "/client/l13.jpg",
];

// Defined 15 specific bento grid spans matching the screenshot pattern (4 columns total per row)
const bentoClasses = [
  // Row 1
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  // Row 2
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
  // Row 3
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  // Row 4
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  // Row 5
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
];

export function ClientSection() {
  return (
    <section className="relative bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start relative">
          
          {/* Subtle background blob exclusively behind the grid on the right */}
          <div className="hidden lg:block absolute top-0 right-0 w-[50%] h-full bg-primary-light/10 rounded-[3rem] -z-10" />

          {/* Left Side: Sticky Heading & Stats */}
          <div className="w-full lg:w-[35%] lg:sticky lg:top-32 shrink-0 z-20">
            <Reveal>
              <div className="mb-4 text-xs font-black text-primary-light uppercase tracking-[0.2em]">
                CLIENT PORTFOLIO
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 tracking-tight leading-[1.2] mb-4">
                Trusted across India's largest enterprises
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-sm md:text-base text-zinc-500 font-medium leading-relaxed mb-8 max-w-sm">
                From global banks to Fortune 500 manufacturers, enterprises rely on us to deliver PAN-India climate control infrastructure.
              </p>
            </Reveal>
            
            <Reveal delay={0.3}>
              <div className="h-px w-full bg-zinc-200 mb-10 max-w-sm" />
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex items-start gap-10">
                <div>
                  <div className="text-2xl font-bold text-zinc-900 mb-1">2,300+</div>
                  <div className="text-xs text-zinc-500 font-medium">Enterprises served</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-900 mb-1">250+</div>
                  <div className="text-xs text-zinc-500 font-medium">Technology experts</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Side: Exact Bento Grid */}
          <div className="w-full lg:w-[65%] flex flex-col relative z-10 lg:pl-10">
            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[160px] gap-2 md:gap-3">
              {allClients.map((client, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (index % 5) * 0.1 }}
                  key={client}
                  className={`group relative flex items-center justify-center rounded-2xl bg-white border border-zinc-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-primary/5 hover:border-primary/10 transition-all duration-300 overflow-hidden ${bentoClasses[index] || "md:col-span-1"}`}
                >
                  <div className="relative w-4/5 h-4/5">
                    <Image
                      src={client}
                      alt={`Client Logo ${index + 1}`}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
