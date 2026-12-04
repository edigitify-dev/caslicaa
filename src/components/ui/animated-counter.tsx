"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import {
  CmsText,
  useContent,
  useVisualEditing,
} from "@/components/cms/content";

export function AnimatedCounter({
  value,
  className,
  editable = true,
}: {
  value: number;
  className?: string;
  editable?: boolean;
}) {
  const editableValue = useContent(String(value));
  const visual = useVisualEditing();
  // Give the editor a stable original key and keep its text outside Motion's
  // DOM updates. Saved copy (including decimals, commas or units) stays exact.
  const showEditableText =
    editable && (visual || editableValue !== String(value));
  const ref = useRef<HTMLSpanElement>(null);
  // Keep the full viewport width so left-aligned counters can enter view on phones.
  const inView = useInView(ref, { once: true, margin: "-100px 0px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView || showEditableText) return;
    const controls = animate(count, value, {
      duration: 1.2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [inView, value, count, showEditableText]);

  if (showEditableText)
    return (
      <span ref={ref} className={className}>
        <CmsText>{value}</CmsText>
      </span>
    );

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
