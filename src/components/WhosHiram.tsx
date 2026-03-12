"use client";

import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Rocket, GraduationCap, Layers } from "lucide-react";

const stats = [
  { key: "projects", icon: Rocket },
  { key: "gpa", icon: GraduationCap },
  { key: "stack", icon: Layers },
] as const;

export default function WhosHiram() {
  const t = useTranslations("whosHiram");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="whosHiram" className="py-24 md:py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="border border-[var(--border)] rounded-2xl p-8 md:p-12 bg-[var(--surface-1)] relative overflow-hidden"
        >
          {/* Decorative accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-transparent" />

          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            {t("title")}
          </h2>

          <p className="text-base md:text-lg text-[var(--ink)]/60 leading-relaxed max-w-2xl mb-8">
            {t("bio")}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-4 mb-8">
            {stats.map(({ key, icon: Icon }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)]"
              >
                <Icon size={16} className="text-[var(--accent)]" />
                <span className="text-sm font-medium font-[family-name:var(--font-heading)]">
                  {t(`stats.${key}`)}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="https://hiram.work"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity font-[family-name:var(--font-heading)]"
          >
            {t("cta")}
            <ArrowRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
