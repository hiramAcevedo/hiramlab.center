"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/useTheme";

/* ─── Types ─── */

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulse: number;      // phase offset for pulsing
  pulseSpeed: number;
}

interface SlidingRect {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  side: "left" | "right";  // which edge it comes from
  opacity: number;
  color: "accent" | "secondary";
}

interface ConstructionLine {
  x1: number;
  y1: number;
  angle: number;
  length: number;
  speed: number;     // how fast the dash offset moves
  phase: number;
}

/* ─── Component ─── */

export default function GenerativeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const stateRef = useRef<{
    nodes: Node[];
    rects: SlidingRect[];
    lines: ConstructionLine[];
    time: number;
  }>({ nodes: [], rects: [], lines: [], time: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const st = stateRef.current;

    /* ─── Init nodes ─── */
    if (st.nodes.length === 0) {
      const count = 24;
      st.nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: 3 + Math.random() * 5,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.012,
      }));
    }

    /* ─── Init sliding rectangles ─── */
    if (st.rects.length === 0) {
      st.rects = Array.from({ length: 6 }, (_, i) => {
        const side = i % 2 === 0 ? "left" : "right" as const;
        const rectW = 60 + Math.random() * 120;
        const rectH = 8 + Math.random() * 20;
        return {
          x: side === "left" ? -rectW - Math.random() * 200 : w + Math.random() * 200,
          y: h * (0.1 + Math.random() * 0.8),
          w: rectW,
          h: rectH,
          vx: (side === "left" ? 1 : -1) * (0.15 + Math.random() * 0.25),
          side,
          opacity: 0,
          color: i % 3 === 0 ? "accent" : "secondary" as const,
        };
      });
    }

    /* ─── Init construction lines ─── */
    if (st.lines.length === 0) {
      st.lines = Array.from({ length: 10 }, () => ({
        x1: Math.random() * w,
        y1: Math.random() * h,
        angle: Math.random() * Math.PI,
        length: 120 + Math.random() * 250,
        speed: 0.3 + Math.random() * 0.6,
        phase: Math.random() * 100,
      }));
    }

    /* ─── Draw loop ─── */
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      st.time += 1;

      const isDark = theme === "dark";
      const accentRGB = isDark ? "255, 51, 51" : "224, 16, 32";
      const secondaryRGB = isDark ? "253, 196, 0" : "0, 20, 255";
      const connectDist = 180;

      /* ─── 1. Construction lines (dashed, slowly animating) ─── */
      for (const line of st.lines) {
        const dashOffset = st.time * line.speed + line.phase;
        const x2 = line.x1 + Math.cos(line.angle) * line.length;
        const y2 = line.y1 + Math.sin(line.angle) * line.length;

        ctx.save();
        ctx.strokeStyle = `rgba(${secondaryRGB}, 0.08)`;
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 12]);
        ctx.lineDashOffset = -dashOffset;
        ctx.beginPath();
        ctx.moveTo(line.x1, line.y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }

      /* ─── 2. Sliding rectangles ─── */
      for (const rect of st.rects) {
        rect.x += rect.vx;

        // Fade in when entering, fade out when leaving
        const insideX = rect.x + rect.w > 0 && rect.x < w;
        if (insideX) {
          rect.opacity = Math.min(rect.opacity + 0.003, 0.12);
        } else {
          rect.opacity = Math.max(rect.opacity - 0.005, 0);
        }

        // Reset when fully off the opposite side
        if (rect.side === "left" && rect.x > w + 50) {
          rect.x = -rect.w - Math.random() * 300;
          rect.y = h * (0.1 + Math.random() * 0.8);
          rect.opacity = 0;
        }
        if (rect.side === "right" && rect.x + rect.w < -50) {
          rect.x = w + Math.random() * 300;
          rect.y = h * (0.1 + Math.random() * 0.8);
          rect.opacity = 0;
        }

        if (rect.opacity > 0) {
          const rgb = rect.color === "accent" ? accentRGB : secondaryRGB;
          // Filled rect
          ctx.fillStyle = `rgba(${rgb}, ${rect.opacity * 0.5})`;
          ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
          // Border
          ctx.strokeStyle = `rgba(${rgb}, ${rect.opacity})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
        }
      }

      /* ─── 3. Node connections ─── */
      const nodes = st.nodes;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectDist) {
            const alpha = 0.18 * (1 - dist / connectDist);
            ctx.strokeStyle = `rgba(${secondaryRGB}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      /* ─── 4. Nodes (bigger, pulsing, with glow) ─── */
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
        node.x = Math.max(0, Math.min(w, node.x));
        node.y = Math.max(0, Math.min(h, node.y));

        node.pulse += node.pulseSpeed;
        const pulseFactor = 0.7 + 0.3 * Math.sin(node.pulse);
        const r = node.radius * pulseFactor;

        // Glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 3);
        const isAccent = node.radius > 5.5;
        const rgb = isAccent ? accentRGB : secondaryRGB;
        gradient.addColorStop(0, `rgba(${rgb}, ${0.35 * pulseFactor})`);
        gradient.addColorStop(0.5, `rgba(${rgb}, ${0.08 * pulseFactor})`);
        gradient.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `rgba(${rgb}, ${0.5 * pulseFactor})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      /* ─── 5. Corner tick marks (blueprint aesthetic) ─── */
      ctx.strokeStyle = `rgba(${secondaryRGB}, 0.1)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      const tickLen = 30;
      // top-left
      ctx.beginPath();
      ctx.moveTo(24, 24 + tickLen); ctx.lineTo(24, 24); ctx.lineTo(24 + tickLen, 24);
      ctx.stroke();
      // top-right
      ctx.beginPath();
      ctx.moveTo(w - 24 - tickLen, 24); ctx.lineTo(w - 24, 24); ctx.lineTo(w - 24, 24 + tickLen);
      ctx.stroke();
      // bottom-left
      ctx.beginPath();
      ctx.moveTo(24, h - 24 - tickLen); ctx.lineTo(24, h - 24); ctx.lineTo(24 + tickLen, h - 24);
      ctx.stroke();
      // bottom-right
      ctx.beginPath();
      ctx.moveTo(w - 24 - tickLen, h - 24); ctx.lineTo(w - 24, h - 24); ctx.lineTo(w - 24, h - 24 - tickLen);
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
