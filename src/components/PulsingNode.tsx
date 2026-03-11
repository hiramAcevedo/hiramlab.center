"use client";

import { useReducedMotion } from "framer-motion";

interface PulsingNodeProps {
  size?: number;
  className?: string;
}

export default function PulsingNode({
  size = 12,
  className = "",
}: PulsingNodeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      className={`inline-block rounded-full bg-[var(--accent-green)] ${
        prefersReducedMotion ? "" : "animate-pulse"
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
