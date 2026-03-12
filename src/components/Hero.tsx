"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { Sparkles } from "lucide-react";
import LogoHiramLab from "./LogoHiramLab";
import LogoHiramLabShort from "./LogoHiramLabShort";
import GenerativeBackground from "./GenerativeBackground";

export default function Hero() {
  const t = useTranslations("hero");
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <section className="h-[100dvh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <GenerativeBackground />

      <div className="max-w-5xl w-full flex flex-col items-center text-center gap-4 relative z-10">
        <div className="w-full max-w-4xl h-[28dvh] md:h-[35dvh] shrink-0 hidden sm:block">
          <LogoHiramLab />
        </div>
        <div className="w-full h-[35dvh] shrink-0 sm:hidden">
          <LogoHiramLabShort />
        </div>

        {/* "by Hiram Acevedo" — right under logo, prominent */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="relative -mt-1"
        >
          <a
            href="#whosHiram"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("whosHiram")?.scrollIntoView({ behavior: "smooth" });
            }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className="group inline-flex items-center gap-2 text-base md:text-lg text-[var(--ink)] hover:text-[var(--accent)] transition-all cursor-pointer font-[family-name:var(--font-heading)] font-semibold tracking-wide"
          >
            {t("byLine")}
            <Sparkles
              size={16}
              className="opacity-40 group-hover:opacity-100 transition-opacity text-[var(--accent-secondary)]"
            />
          </a>

          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-3 py-1.5 bg-[var(--surface-2)] border border-[var(--border)] rounded-lg text-xs text-[var(--ink)]/60 whitespace-nowrap font-[family-name:var(--font-heading)]"
              >
                {t("byLineTooltip")}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="text-lg md:text-xl text-[var(--ink)]/60 font-[family-name:var(--font-heading)] font-medium max-w-2xl px-4"
        >
          {t("subtitle")}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className="text-base text-[var(--ink)]/40 max-w-2xl px-4"
        >
          {t("tagline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/projects"
            className="flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity font-[family-name:var(--font-heading)]"
          >
            {t("exploreProjects")}
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-semibold hover:bg-[var(--surface-1)] transition-colors font-[family-name:var(--font-heading)]"
          >
            {t("contactUs")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
