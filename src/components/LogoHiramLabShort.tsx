"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useState, useEffect } from "react";

interface LogoHiramLabShortProps {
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

export default function LogoHiramLabShort({
  size,
  className = "",
}: LogoHiramLabShortProps) {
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
      ? "/assets/lab-short-dark-yellow.webp"
      : "/assets/lab-short-light.webp";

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
          alt="HiLab"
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
        aria-label="HiLab logo"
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
          <g transform="matrix(2.679837,0,0,2.840954,-543.890611,-775.971762)">
            <motion.path
              d="M240,499.86L240,397.734"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.91px" }}
              variants={drawLine(0.0)}
            />
          </g>
        </motion.g>
        <motion.g variants={drawLine(0.05)}>
          <g transform="matrix(1.462239,0,0,2.679837,-217.776078,-697.244741)">
            <motion.path
              d="M207,500L724.479,500"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "1.16px" }}
              variants={drawLine(0.05)}
            />
          </g>
        </motion.g>

        {/* Red trapezoid */}
        <motion.g variants={flyIn(0.1, 0, -150)}>
          <g transform="matrix(1.202973,0,0,1.187551,-567.570606,-235.488195)">
            <path d="M747,515L670,515L689.25,483L747,483L747,515Z" style={{ fill: "var(--accent)" }} />
          </g>
        </motion.g>

        {/* Vertical line */}
        <motion.g variants={drawLine(0.1)}>
          <g transform="matrix(2.679837,0,0,5.258758,-1057.213663,-2024.770887)">
            <motion.path
              d="M724.479,450.797L724.479,501.86"
              style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "0.6px" }}
              variants={drawLine(0.1)}
            />
          </g>
        </motion.g>

        {/* Green circle */}
        <motion.g variants={flyIn(0.25, 200, -100)}>
          <g transform="matrix(2.679837,0,0,2.679837,-1072.177864,-626.918551)">
            <circle cx="579.531" cy="425.266" r="25.531" style={{ fill: "var(--accent-green)" }} />
          </g>
        </motion.g>

        {/* Lines from green circle area */}
        <motion.g variants={flyIn(0.3, 150, -80)}>
          <g transform="matrix(0.455936,0,0,2.679837,584.776364,-725.360701)">
            <path d="M531,437L724.479,437" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "1.3px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.35, 150, -80)}>
          <g transform="matrix(2.095765,0.935869,0.935869,1.180281,-1413.177977,-687.363526)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.32px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.35, 150, -80)}>
          <g transform="matrix(2.042836,1.020678,1.020678,1.04439,-1426.621851,-677.089928)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.32px" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.4, 150, -80)}>
          <g transform="matrix(2.223309,0.731502,0.731502,1.50774,-1391.447259,-712.12005)">
            <path d="M723.479,437L683,501.86" style={{ fill: "none", stroke: "rgb(54,0,0)", strokeWidth: "0.32px" }} />
          </g>
        </motion.g>

        {/* Red dot */}
        <motion.g variants={flyIn(0.55, 0, -100)}>
          <g transform="matrix(2.679837,0,0,2.679837,-548.378055,-715.625337)">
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
          <g transform="matrix(0.669959,-0,0,2.148619,6.62527,-449.127237)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.15, -200, 0)}>
          <g transform="matrix(0.669959,-0,0,2.148619,204.933233,-449.127237)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>
        <motion.g variants={flyIn(0.2, -200, 0)}>
          <g transform="matrix(0.417065,-0,0,2.148619,546.449716,-451.398399)">
            <rect x="550" y="370" width="260" height="150" style={{ fill: "var(--block-blue)" }} />
          </g>
        </motion.g>

        {/* Gray trapezoid */}
        <motion.g variants={flyIn(0.15, 0, 150)}>
          <g transform="matrix(1.187551,0,0,0.485659,-189.096697,152.637226)">
            <path d="M438,421L399,421L408.75,369L428.25,369L438,421Z" style={{ fill: "var(--gray-tech)" }} />
          </g>
        </motion.g>
      </motion.svg>

      {/* Layer 3: Full SVG img — crossfades in (light: blocks hidden, dark: textured golden visible) */}
      <img
        src={imgSrc}
        alt="HiLab"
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
