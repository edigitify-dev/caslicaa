"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Wind, Snowflake, ThermometerSun, Settings, Fan, Layers, Activity, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

const icons = [Wind, Snowflake, ThermometerSun, Settings, Fan, Layers, Activity];

export function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const displayedProducts = showAll ? siteConfig.products : siteConfig.products.slice(0, 4);

  return (
    <section id="products" className="relative bg-zinc-50 border-t border-black/5 py-16 md:py-20 lg:py-24" ref={containerRef}>
      
      {/* Background Decor (Wrapped in its own overflow container so it doesn't break sticky) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute left-[5%] top-[10%] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute right-[5%] bottom-[10%] h-[600px] w-[600px] rounded-full bg-primary-light/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 relative items-start">
          
          {/* Sticky Left Column */}
          <div className="w-full lg:w-[40%] lg:sticky lg:top-32 shrink-0 z-20">
            <Reveal>
              <motion.div
                className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-white/80 backdrop-blur-md px-4 py-2 text-sm font-bold text-primary shadow-sm"
              >
                <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                Our Core Offerings
              </motion.div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.2]">
                Engineered <br className="hidden lg:block"/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Solutions</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2} className="mt-6 max-w-md">
               <p className="text-base lg:text-lg text-zinc-600 font-medium leading-relaxed">
                Explore our comprehensive range of customized climate control equipment, engineered for maximum efficiency and precision.
              </p>
            </Reveal>

            {/* Custom Progress Indicator for the side */}
            <div className="hidden lg:block mt-10">
              <div className="h-[250px] w-1.5 bg-zinc-200/80 rounded-full relative overflow-hidden shadow-inner">
                <motion.div 
                  className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-primary-light rounded-full shadow-[0_0_15px_rgba(49,103,91,0.5)]"
                  style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                />
              </div>
            </div>
          </div>

          {/* Scrolling Right Column (Cards) */}
          <div className="w-full lg:w-[60%] flex flex-col gap-8 lg:gap-12 relative z-10 pb-12">
            {displayedProducts.map((product, index) => {
              const Icon = icons[index % icons.length];
              
              return (
                <ProductCard 
                  key={product.title} 
                  product={product} 
                  index={index} 
                  icon={Icon} 
                />
              );
            })}

            {/* View More Button */}
            {siteConfig.products.length > 4 && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/25 hover:scale-105"
                >
                  <span>{showAll ? "View Less" : "View All Products"}</span>
                  {showAll ? (
                    <ChevronUp className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1" />
                  ) : (
                    <ChevronDown className="h-5 w-5 transition-transform duration-500 group-hover:translate-y-1" />
                  )}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index, icon: Icon }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 150, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-white border border-black/5 shadow-2xl transition-all duration-500 hover:shadow-3xl hover:shadow-primary/20 hover:border-primary/20 hover:-translate-y-2"
    >
      {/* Content Top */}
      <div className="p-6 lg:p-8 pb-4 lg:pb-4 relative z-10">
        <div className="flex items-start justify-between">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 border border-zinc-100 text-zinc-900 shadow-sm transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30 group-hover:scale-110 group-hover:-rotate-3">
            <Icon strokeWidth={1.5} className="h-6 w-6" />
          </div>
          <div className="text-[56px] leading-none font-black text-zinc-100/50 transition-all duration-500 group-hover:text-primary/10 select-none pointer-events-none">
            0{index + 1}
          </div>
        </div>

        <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-zinc-900 leading-tight">
          {product.title}
        </h3>
        <p className="mt-3 text-sm lg:text-base leading-relaxed text-zinc-600">
          {product.description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-bold text-primary transition-colors">
          <span className="relative overflow-hidden">
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Explore Details</span>
            <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-primary-light">Explore Details</span>
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary-light" />
        </div>
      </div>

      {/* Image Bottom */}
      <div className="relative h-48 lg:h-64 w-full bg-zinc-50 border-t border-zinc-100 overflow-hidden group-hover:bg-zinc-100 transition-colors duration-500 flex items-center justify-center p-6">
        {product.image && (
          <div className="relative w-full h-full z-10 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-4">
            <Image 
              src={product.image}
              alt={product.title}
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
        )}
      </div>
      
      {/* Hover Gradient Overlay over the whole card */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-multiply pointer-events-none z-20" />
    </motion.div>
  );
}
