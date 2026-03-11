"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import LocaleSwitch from "./LocaleSwitch";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
  const t = useTranslations("header");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg)]/80 backdrop-blur-lg border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 grid grid-cols-[auto_1fr_auto] items-center">
        <div className="flex items-center gap-4">
          {/* Hamburger (mobile only, left side) */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* HiramLab wordmark */}
          <Link href="/" className="flex items-center">
            <Image
              src={
                theme === "dark"
                  ? "/assets/main-lab-dark-yellow.webp"
                  : "/assets/main-lab-light.webp"
              }
              alt="HiramLab"
              width={120}
              height={28}
              priority
              className="hidden sm:block h-7 w-auto"
            />
            <Image
              src={
                theme === "dark"
                  ? "/assets/lab-short-dark-yellow.webp"
                  : "/assets/lab-short-light.webp"
              }
              alt="HiLab"
              width={40}
              height={28}
              priority
              className="sm:hidden h-7 w-auto"
            />
          </Link>
        </div>

        <nav className="hidden md:flex items-center justify-center gap-8">
          <Link
            href="/projects"
            className="text-base font-medium text-[var(--ink)]/70 hover:text-[var(--ink)] transition-colors font-[family-name:var(--font-heading)]"
          >
            {t("projects")}
          </Link>
          <Link
            href="/contact"
            className="text-base font-medium text-[var(--ink)]/70 hover:text-[var(--ink)] transition-colors font-[family-name:var(--font-heading)]"
          >
            {t("contact")}
          </Link>
          <a
            href="https://hiram.work"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-medium text-[var(--accent)] hover:opacity-80 transition-opacity font-[family-name:var(--font-heading)] inline-flex items-center gap-1"
          >
            {t("founder")} <ExternalLink size={14} />
          </a>
        </nav>

        <div className="hidden md:flex items-center justify-end gap-3">
          <LocaleSwitch />
          <ThemeToggle />
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium font-[family-name:var(--font-heading)]"
              >
                {t("projects")}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium font-[family-name:var(--font-heading)]"
              >
                {t("contact")}
              </Link>
              <a
                href="https://hiram.work"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-[var(--accent)] font-[family-name:var(--font-heading)] inline-flex items-center gap-1"
              >
                {t("founder")} <ExternalLink size={14} />
              </a>
              <div className="flex items-center gap-3 pt-2 border-t border-[var(--border)]">
                <LocaleSwitch />
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
