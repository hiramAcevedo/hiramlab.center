"use client";

import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FlaskConical, BookOpen, Hammer, Sparkles } from "lucide-react";

const principles = [
  { key: "experiment", icon: FlaskConical },
  { key: "learnPublic", icon: BookOpen },
  { key: "buildUnderstand", icon: Hammer },
  { key: "delight", icon: Sparkles },
] as const;

export default function Philosophy() {
  const t = useTranslations("philosophy");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 px-6 bg-[var(--surface-1)]" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12 font-[family-name:var(--font-heading)]"
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {principles.map(({ key, icon: Icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="p-6 border border-[var(--border)] rounded-xl bg-[var(--bg)] hover:border-[var(--accent)] transition-colors"
            >
              <Icon
                size={24}
                className="text-[var(--accent)] mb-3"
              />
              <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] mb-2">
                {t(`${key}.title`)}
              </h3>
              <p className="text-sm text-[var(--ink)]/60 leading-relaxed">
                {t(`${key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
