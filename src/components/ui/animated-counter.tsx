"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { useContent } from "@/components/cms/content";

export function AnimatedCounter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const editableValue = useContent(String(value));
  const parsedValue = Number(editableValue);
  const targetValue = Number.isFinite(parsedValue) ? parsedValue : value;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, targetValue, {
      duration: 1.2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [inView, targetValue, count]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
