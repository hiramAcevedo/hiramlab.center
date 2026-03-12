"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import PulsingNode from "./PulsingNode";
import DecorativeBlock from "./DecorativeBlock";

interface ProjectSheetProps {
  title: string;
  description: string;
  status: string;
  license: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  extraImages?: string[];
  children: React.ReactNode;
}

export default function ProjectSheet({
  title,
  description,
  status,
  license,
  stack,
  liveUrl,
  repoUrl,
  image,
  extraImages,
  children,
}: ProjectSheetProps) {
  const t = useTranslations("projectDetail");

  return (
    <div className="max-w-4xl mx-auto relative">
      <DecorativeBlock
        className="-top-8 -right-12 opacity-30 hidden lg:block"
        rotation={-2}
        size={{ w: 100, h: 60 }}
      />

      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-[var(--ink)]/50 hover:text-[var(--ink)] transition-colors mb-8 font-[family-name:var(--font-heading)]"
      >
        <ArrowLeft size={14} />
        {t("back")}
      </Link>

      {/* Hero image — full width, after title rendered by MDX h1 */}
      {image && (
        <div className="relative aspect-[21/9] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] mb-8">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        {/* Content — MDX + extra images inline */}
        <article className="prose max-w-none text-[var(--ink)] [&_h1]:font-[family-name:var(--font-heading)] [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:font-[family-name:var(--font-heading)] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:font-[family-name:var(--font-heading)] [&_p]:text-[var(--ink)]/70 [&_p]:leading-relaxed [&_li]:text-[var(--ink)]/70 [&_table]:text-sm [&_th]:text-left [&_th]:font-semibold [&_th]:pb-2 [&_th]:border-b [&_th]:border-[var(--border)] [&_td]:py-1.5 [&_td]:pr-4 [&_strong]:text-[var(--ink)]">
          {children}

          {/* Extra images — shown after MDX content on the left */}
          {extraImages && extraImages.length > 0 && (
            <div className="mt-10 not-prose">
              <h2 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-4">
                Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {extraImages.map((src, i) => (
                  <div
                    key={i}
                    className="relative aspect-[21/9] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface-2)]"
                  >
                    <Image
                      src={src}
                      alt={`${title} screenshot ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Metadata sidebar */}
        <aside className="space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink)]/40 mb-2">
              {t("status")}
            </h2>
            <div className="flex items-center gap-2">
              {status === "active" && <PulsingNode size={8} />}
              <span className="text-sm font-medium capitalize">{status}</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink)]/40 mb-2">
              {t("license")}
            </h2>
            <span className="text-sm">{license}</span>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink)]/40 mb-2">
              {t("stack")}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-xs bg-[var(--surface-2)] rounded font-[family-name:var(--font-code)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(liveUrl || repoUrl) && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink)]/40 mb-2">
                {t("links")}
              </h2>
              <div className="flex flex-col gap-2">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[var(--accent)] hover:underline"
                  >
                    <ExternalLink size={14} />
                    {t("live")}
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[var(--ink)]/60 hover:text-[var(--ink)]"
                  >
                    <Github size={14} />
                    {t("repo")}
                  </a>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
