"use client";

import { motion } from "framer-motion";

export function Marquee({ items }: { items: string[] }) {
  const content = [...items, ...items];

  return (
    <div className="bg-primary-light/60 overflow-hidden border-y border-black/10 py-3">
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        {content.map((item, i) => (
          <span
            key={i}
            className="text-primary flex shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap"
          >
            <span className="bg-primary h-1.5 w-1.5 shrink-0 rounded-full" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
