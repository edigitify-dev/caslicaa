"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, useSpring } from "framer-motion";
import { ArrowUpRight, Wind, Snowflake, ThermometerSun, Settings, Fan, Layers, Activity } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

const icons = [Wind, Snowflake, ThermometerSun, Settings, Fan, Layers, Activity];

export function ProductsSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Translate the entire track horizontally
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-80%"]);
  
  // Background color subtle transition based on scroll
  const bgOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.01, 0.04, 0.01]);
  const bgTemplate = useMotionTemplate`rgba(57, 173, 72, ${bgOpacity})`; // using primary color #39ad48

  return (
    <section ref={targetRef} id="products" className="relative h-[400vh] bg-zinc-50 border-t border-black/5">
      <motion.div 
        style={{ backgroundColor: bgTemplate }} 
        className="sticky top-0 flex h-screen flex-col overflow-hidden transition-colors duration-300"
      >
        
        {/* Header Section */}
        <div className="w-full px-6 md:px-12 lg:px-24 pt-12 lg:pt-16 flex flex-col lg:flex-row justify-between items-start lg:items-end z-20 pointer-events-none shrink-0 relative">
          <div className="relative z-10">
            <Reveal>
              <motion.div
                className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-white/80 backdrop-blur-md px-4 py-2 text-sm font-bold text-primary shadow-sm"
              >
                <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                Our Core Offerings
              </motion.div>
              <h2 className="text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl lg:text-[4.5rem] leading-[1.1]">
                Engineered <br className="hidden lg:block"/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Solutions</span>
              </h2>
            </Reveal>
          </div>
          
          <Reveal delay={0.2} className="hidden lg:block max-w-md pb-4 z-10">
             <p className="text-lg text-zinc-600 font-medium leading-relaxed">
              Scroll to explore our comprehensive range of customized climate control equipment, engineered for maximum efficiency.
            </p>
          </Reveal>
          
          {/* Decorative background element behind text */}
          <div className="absolute top-0 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[80px] -z-10 mix-blend-multiply" />
        </div>

        {/* Horizontal Track */}
        <div className="flex-1 relative flex items-center min-h-0">
          <motion.div 
            style={{ x }} 
            className="flex w-max gap-8 px-6 md:px-12 lg:px-24 items-center h-full py-4 lg:py-8 z-10"
          >
            {siteConfig.products.map((product, index) => {
              const Icon = icons[index % icons.length];
              
              return (
                <Card 
                  key={product.title} 
                  product={product} 
                  index={index} 
                  icon={Icon} 
                />
              );
            })}
          </motion.div>
        </div>

        {/* Progress Bar at the bottom */}
        <div className="w-full shrink-0 flex items-center justify-center pb-8 pt-4 z-20 relative">
          <div className="w-64 md:w-96 overflow-hidden rounded-full bg-zinc-200 h-1.5">
            <motion.div 
              className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
              style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
            />
          </div>
        </div>

        {/* Ambient background blob */}
        <div className="pointer-events-none absolute right-[10%] top-[40%] h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </motion.div>
    </section>
  );
}

function Card({ product, index, icon: Icon }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -15, scale: 1.02 }}
      className="group relative flex h-full max-h-[600px] w-[85vw] sm:w-[420px] shrink-0 flex-col overflow-hidden rounded-[2rem] bg-white border border-zinc-200/60 shadow-xl shadow-zinc-200/50 transition-all hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30"
    >
      {/* Huge Watermark Number */}
      <div className="absolute -right-4 -top-8 text-[150px] lg:text-[180px] font-black text-zinc-100/80 transition-all duration-500 group-hover:text-primary/5 group-hover:scale-110 select-none pointer-events-none origin-top-right">
        0{index + 1}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-8 lg:p-10">
        <div className="mb-auto">
          <div className="mb-8 flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl bg-zinc-50 border border-zinc-100 text-zinc-900 shadow-sm transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30 group-hover:scale-110 group-hover:-rotate-3">
            <Icon strokeWidth={1.5} className="h-7 w-7 lg:h-8 lg:w-8" />
          </div>
          <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-zinc-900 leading-tight">
            {product.title}
          </h3>
        </div>
        
        <div>
          <p className="mt-4 lg:mt-6 text-base lg:text-lg leading-relaxed text-zinc-600 line-clamp-3">
            {product.description}
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm lg:text-base font-bold text-primary group-hover:text-primary-light transition-colors">
            <span className="relative overflow-hidden">
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Explore Product</span>
              <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0">Explore Product</span>
            </span>
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>

      {/* Premium Image Display */}
      <div className="relative h-64 lg:h-[300px] w-full bg-zinc-50 border-t border-zinc-100 mt-auto transition-colors duration-500 group-hover:bg-zinc-100/50">
        <div className="absolute inset-0 flex items-center justify-center p-2 lg:p-4">
          {product.image ? (
            <div className="relative w-full h-full">
              <Image 
                src={product.image}
                alt={product.title}
                fill
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.15] drop-shadow-2xl"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ) : (
            <>
              <div className="h-[1px] w-1/3 bg-gradient-to-r from-transparent via-zinc-300 to-transparent group-hover:via-primary/40 transition-all duration-500" />
              <span className="absolute text-xs font-bold text-zinc-400 tracking-[0.2em] uppercase transition-colors duration-500 group-hover:text-primary/60">
                <Icon className="h-3 w-3 inline-block mr-2 mb-0.5" /> Component
              </span>
            </>
          )}
        </div>
        {/* Glow overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-multiply" />
      </div>
    </motion.div>
  );
}
