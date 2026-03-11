"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import LogoHiramLab from "./LogoHiramLab";
import LogoHiramLabShort from "./LogoHiramLabShort";
import DecorativeBlock from "./DecorativeBlock";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="h-[100dvh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative blocks in corners */}
      <DecorativeBlock
        className="top-24 -left-8 opacity-60"
        rotation={-3}
        size={{ w: 140, h: 90 }}
      />
      <DecorativeBlock
        className="bottom-32 -right-6 opacity-50"
        rotation={2}
        size={{ w: 100, h: 70 }}
      />

      <div className="max-w-3xl w-full flex flex-col items-center text-center gap-8 relative z-10">
        <div className="w-full max-h-[40dvh] aspect-square shrink hidden sm:block">
          <LogoHiramLab />
        </div>
        <div className="w-full max-h-[40dvh] aspect-square shrink sm:hidden">
          <LogoHiramLabShort />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="text-lg md:text-xl text-[var(--ink)]/60 font-[family-name:var(--font-heading)] font-medium max-w-xl"
        >
          {t("subtitle")}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="text-base text-[var(--ink)]/40 max-w-lg"
        >
          {t("tagline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.5 }}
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
