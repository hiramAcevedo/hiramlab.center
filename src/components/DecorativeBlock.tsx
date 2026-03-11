"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface DecorativeBlockProps {
  className?: string;
  rotation?: number;
  size?: { w: number; h: number };
}

export default function DecorativeBlock({
  className = "",
  rotation = 2,
  size = { w: 120, h: 80 },
}: DecorativeBlockProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" as const }}
      className={`absolute pointer-events-none ${className}`}
      style={{
        width: size.w,
        height: size.h,
        background: "var(--block-blue)",
        transform: `rotate(${rotation}deg)`,
        borderRadius: 2,
      }}
    />
  );
}
