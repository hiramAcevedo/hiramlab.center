"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useState, useEffect } from "react";

interface LogoHiramLabProps {
  size?: number;
  className?: string;
}

/* ── animation helpers ─────────────────────────────────── */

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const flyIn = (delay: number, x: number, y: number): Variants => ({
  hidden: { x, y, opacity: 0 },
  visible: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.7, ease: EASE_OUT },
  },
});

const drawLine = (delay: number): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { delay, duration: 0.6, ease: "easeInOut" as const },
  },
});

/* ── component ─────────────────────────────────────────── */

export default function LogoHiramLab({
  size,
  className = "",
}: LogoHiramLabProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showFinal, setShowFinal] = useState(!!prefersReducedMotion);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const check = () => {
      setTheme(
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light"
      );
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowFinal(true);
      return;
    }
    // Crossfade overlaps the tail of the animation — no pause
    const timer = setTimeout(() => setShowFinal(true), 700);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  const imgSrc =
    theme === "dark"
      ? "/assets/main-lab-dark-yellow.webp"
      : "/assets/main-lab-light.webp";

  const svgStyle = {
    fillRule: "evenodd" as const,
    clipRule: "evenodd" as const,
    strokeLinejoin: "bevel" as const,
    strokeMiterlimit: 1.5,
  };

  /* Reduced motion: static image only */
  if (prefersReducedMotion) {
    return (
      <div
        className={`relative aspect-square ${className}`}
        style={size ? { width: size, height: size } : undefined}
      >
        <img
          src={imgSrc}
          alt="HiramLab"
          width={1000}
          height={1000}
          className="w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Layer 1: Fading SVG — lines, red trap, green circle, etc. (no blue blocks/gray trap) */}
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        initial="hidden"
        animate="visible"
        role="img"
        aria-label="HiramLab logo"
        className="absolute inset-0"
        style={{
          ...svgStyle,
          opacity: showFinal ? 0 : 1,
          transition: "opacity 0.6s ease",
          pointerEvents: "none",
        }}
      >
        {/* Construction lines */}
        <motion.g variants={drawLine(0.0)}>
          <g transform="matrix(1.772769,0,0,1.879352,-329.213745,-363.94598)">
            <motion.path
              d="M240,499.86L240,397.734"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.57px" }}
              variants={drawLine(0.0)}
            />
          </g>
        </motion.g>
        <motion.g variants={drawLine(0.05)}>
          <g transform="matrix(1.061992,0,0,1.772769,-182.082831,-311.866379)">
            <motion.path
              d="M207,500L724.479,500"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.71px" }}
              variants={drawLine(0.05)}
            />
          </g>
        </motion.g>
        <motion.g variants={drawLine(0.1)}>
          <g transform="matrix(1.772769,0,0,1.631408,-369.987443,-264.456191)">
            <motion.path
              d="M465.739,429L465.739,506"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.61px" }}
              variants={drawLine(0.1)}
            />
          </g>
        </motion.g>

        {/* Red trapezoid */}
        <motion.g variants={flyIn(0.25, 0, -150)}>
          <g transform="matrix(1.795792,0,0,1.772769,-934.971381,-463.376123)">
            <path d="M747,515L670,515L689.25,483L747,483L747,515Z" style={{ fill: "var(--accent)" }} />
          </g>
        </motion.g>

        {/* Green circle */}
        <motion.g variants={flyIn(0.4, 200, -100)}>
          <g transform="matrix(1.772769,0,0,1.772769,-352.371285,-259.978524)">
            <circle cx="579.531" cy="425.266" r="25.531" style={{ fill: "var(--accent-green)" }} />
          </g>
        </motion.g>

        {/* Lines from green circle area */}
        <motion.g variants={flyIn(0.4, 150, -80)}>
          <g transform="matrix(2.808345,0,0,1.772769,-1072.335998,-325.100103)">
            <path d="M531,437L724.479,437" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.53px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.45, 150, -80)}>
          <g transform="matrix(1.386393,0.619097,0.619097,0.780781,-577.950125,-299.964163)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.48px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.45, 150, -80)}>
          <g transform="matrix(1.351379,0.6752,0.6752,0.690886,-586.843533,-293.167958)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.48px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.5, 150, -80)}>
          <g transform="matrix(1.470766,0.483904,0.483904,0.997402,-563.574792,-316.34113)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.48px" }} />
          </g>
        </motion.g>

        {/* Vertical line */}
        <motion.g variants={drawLine(0.15)}>
          <g transform="matrix(1.772769,0,0,3.47878,-342.472147,-1184.687624)">
            <motion.path
              d="M724.479,450.797L724.479,501.86"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.45px" }}
              variants={drawLine(0.15)}
            />
          </g>
        </motion.g>

        {/* Red dot */}
        <motion.g variants={flyIn(0.55, 0, -100)}>
          <g transform="matrix(1.772769,0,0,1.772769,-332.149542,-322.856442)">
            <circle cx="339" cy="424" r="7" style={{ fill: "rgb(255,0,0)" }} />
          </g>
        </motion.g>
      </motion.svg>

      {/* Layer 2: Persistent SVG — blue blocks + gray trapezoid (after fading SVG so gray renders on top of red) */}
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        initial="hidden"
        animate="visible"
        className="absolute inset-0"
        style={{
          ...svgStyle,
          opacity: theme === "dark" && showFinal ? 0 : 1,
          transition: "opacity 0.6s ease",
          pointerEvents: "none",
        }}
      >
        {/* Blue blocks */}
        <motion.g variants={flyIn(0.1, -200, 0)}>
          <g transform="matrix(0.443192,-0,0,1.421357,361.279971,-142.365782)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.15, -200, 0)}>
          <g transform="matrix(0.443192,-0,0,1.421357,492.464913,-142.365782)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.2, -200, 0)}>
          <g transform="matrix(0.275897,-0,0,1.421357,718.385343,-143.868204)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>

        {/* Gray trapezoid */}
        <motion.g variants={flyIn(0.3, 0, 150)}>
          <g transform="matrix(1.772769,0,0,0.724989,-369.987443,116.015543)">
            <path d="M438,421L399,421L408.75,369L428.25,369L438,421Z" style={{ fill: "var(--gray-tech)" }} />
          </g>
        </motion.g>
      </motion.svg>

      {/* Layer 3: Full SVG img — crossfades in (light: blocks hidden, dark: textured golden visible) */}
      <img
        src={imgSrc}
        alt="HiramLab"
        width={1000}
        height={1000}
        className="absolute inset-0 w-full h-full"
        style={{
          opacity: showFinal ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      />
    </div>
  );
}
