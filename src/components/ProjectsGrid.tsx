"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ExternalLink, ArrowRight } from "lucide-react";
import PulsingNode from "./PulsingNode";

interface ProjectMeta {
  title: string;
  slug: string;
  description: string;
  status: string;
  stack: string[];
  category: string;
  liveUrl?: string;
  image?: string;
}

const filters = ["all", "filterAi", "filterWeb", "filterTool", "filterDesktop"] as const;
const categoryMap: Record<string, string> = {
  filterAi: "ai",
  filterWeb: "web",
  filterTool: "tool",
  filterDesktop: "desktop",
};

export default function ProjectsGrid({
  projects,
}: {
  projects: ProjectMeta[];
}) {
  const t = useTranslations("projects");
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.category === categoryMap[active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`px-4 py-1.5 text-sm rounded-lg font-[family-name:var(--font-heading)] font-medium transition-colors ${
              active === key
                ? "bg-[var(--accent)] text-white"
                : "bg-[var(--surface-2)] text-[var(--ink)]/60 hover:text-[var(--ink)]"
            }`}
          >
            {t(key)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="group bg-[var(--surface-1)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--accent)] transition-all duration-300 blueprint-grid"
          >
            {/* Project image */}
            {project.image && (
              <div className="h-44 relative overflow-hidden bg-[var(--surface-2)]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold font-[family-name:var(--font-heading)]">
                  {project.title}
                </h3>
                <div className="flex items-center gap-1.5">
                  {project.status === "active" && <PulsingNode size={6} />}
                  <span className="text-[10px] font-[family-name:var(--font-code)] text-[var(--ink)]/40 uppercase">
                    {t(`status.${project.status}`)}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[var(--ink)]/60 mb-3 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-1.5 py-0.5 text-[10px] bg-[var(--surface-2)] rounded font-[family-name:var(--font-code)] text-[var(--ink)]/60"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="text-[10px] text-[var(--ink)]/40">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs text-[var(--accent)] hover:underline font-medium flex items-center gap-1"
                >
                  Details <ArrowRight size={12} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--ink)]/40 hover:text-[var(--ink)] flex items-center gap-1"
                  >
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
