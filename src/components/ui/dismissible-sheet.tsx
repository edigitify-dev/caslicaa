"use client";

import { motion, useDragControls, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

export function DismissibleSheet({
  children,
  onClose,
  labelledBy,
  contentClassName,
}: {
  children: ReactNode;
  onClose: () => void;
  labelledBy: string;
  contentClassName?: string;
}) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotion();
  const dragControls = useDragControls();

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      initial={
        mobile
          ? { y: "100%" }
          : { opacity: 0, y: 24, scale: 0.97 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        mobile
          ? { y: "100%" }
          : { opacity: 0, y: 16, scale: 0.97 }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.25,
        ease: [0.16, 1, 0.3, 1],
      }}
      drag={mobile ? "y" : false}
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 1 }}
      dragMomentum={false}
      onDragEnd={(_, { offset, velocity }) => {
        if (mobile && (offset.y > 80 || (offset.y > 20 && velocity.y > 500))) {
          onClose();
        }
      }}
      className="relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[2rem] border border-black/5 bg-white text-zinc-900 shadow-2xl md:rounded-[2rem]"
    >
      <div
        aria-hidden="true"
        onPointerDown={(event) => {
          if (mobile) dragControls.start(event);
        }}
        className="flex h-9 shrink-0 touch-none cursor-grab items-center justify-center active:cursor-grabbing md:hidden"
      >
        <span className="h-1 w-12 rounded-full bg-zinc-300" />
      </div>
      <div
        className={cn(
          "min-h-0 overflow-y-auto overscroll-contain p-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:p-9",
          contentClassName,
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
