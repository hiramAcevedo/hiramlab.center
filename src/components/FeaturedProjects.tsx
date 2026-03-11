"use client";

import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { ExternalLink, ArrowRight } from "lucide-react";
import PulsingNode from "./PulsingNode";

interface FeaturedProject {
  slug: string;
  title: string;
  description: string;
  status: string;
  stack: string[];
  liveUrl?: string;
}

const featured: FeaturedProject[] = [
  {
    slug: "hanziflow",
    title: "HanziFlow",
    description:
      "6-tool ecosystem for Mandarin learning with local AI on Apple Silicon",
    status: "active",
    stack: ["Next.js", "Python", "FastAPI", "Ollama"],
  },
  {
    slug: "endopolis",
    title: "Endopolis",
    description:
      "Production medical system — 200+ patients, 80% scheduling reduction",
    status: "active",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    liveUrl: "https://endopolis.vercel.app",
  },
  {
    slug: "contextdistill",
    title: "ContextDistill",
    description: "CLI for document-to-Markdown conversion optimized for LLMs",
    status: "stable",
    stack: ["Python", "Pandoc", "Ollama"],
  },
  {
    slug: "precision-scroll-capture",
    title: "Precision Scroll Capture",
    description: "Browser extension for long-scroll area capture and stitching",
    status: "stable",
    stack: ["JavaScript", "Chrome APIs", "Canvas"],
  },
];

export default function FeaturedProjects() {
  const t = useTranslations("featured");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12 font-[family-name:var(--font-heading)]"
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="group relative bg-[var(--surface-1)] border border-[var(--border)] rounded-xl p-6 hover:border-[var(--accent)] transition-all duration-300 blueprint-grid"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)]">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2">
                  {project.status === "active" && <PulsingNode size={8} />}
                  <span className="text-xs font-[family-name:var(--font-code)] text-[var(--ink)]/40 uppercase">
                    {project.status}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[var(--ink)]/60 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs bg-[var(--surface-2)] rounded font-[family-name:var(--font-code)] text-[var(--ink)]/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm text-[var(--accent)] hover:underline font-medium flex items-center gap-1"
                >
                  View Details <ArrowRight size={14} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--ink)]/50 hover:text-[var(--ink)] flex items-center gap-1"
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:underline font-medium font-[family-name:var(--font-heading)]"
          >
            {t("viewAll")} <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
