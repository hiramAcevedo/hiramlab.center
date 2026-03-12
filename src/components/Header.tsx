"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "./ThemeToggle";
import LocaleSwitch from "./LocaleSwitch";
import FlaskIcon from "./FlaskIcon";

export default function Header() {
  const t = useTranslations("header");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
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
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Flask icon + HiramLab text slide */}
        <Link href="/" aria-label="Home" className="relative flex items-center h-10 gap-3">
          {/* Flask icon — always visible */}
          <div className="shrink-0">
            <FlaskIcon size={44} />
          </div>

          {/* "HiramLab" text — slides in from the right when scrolled past hero */}
          <span
            className={`whitespace-nowrap text-xl font-bold font-[family-name:var(--font-heading)] text-[var(--ink)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              pastHero
                ? "translate-x-0 opacity-100 max-w-[120px]"
                : "-translate-x-4 opacity-0 max-w-0"
            } overflow-hidden`}
          >
            Hiram<span className="text-[var(--accent)]">Lab</span>
          </span>
        </Link>

        {/* Desktop nav + toggles pushed right */}
        <div className="hidden md:flex items-center justify-end gap-6">
          <nav className="flex items-center gap-6">
            <Link
              href="/projects"
              className="relative text-base font-bold text-[var(--ink)] hover:text-[var(--accent)] transition-colors font-[family-name:var(--font-heading)] pb-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[var(--ink)] hover:after:w-full after:transition-all after:duration-200"
            >
              {t("projects")}
            </Link>
            <Link
              href="/contact"
              className="relative text-base font-bold text-[var(--ink)] hover:text-[var(--accent)] transition-colors font-[family-name:var(--font-heading)] pb-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[var(--ink)] hover:after:w-full after:transition-all after:duration-200"
            >
              {t("contact")}
            </Link>
            <a
              href="https://hiram.work"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-base font-bold text-[var(--accent)] hover:opacity-80 transition-opacity font-[family-name:var(--font-heading)] inline-flex items-center gap-1 pb-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-200"
            >
              {t("founder")} <ExternalLink size={14} />
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <LocaleSwitch />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-9 h-9 flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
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
                className="text-lg font-bold font-[family-name:var(--font-heading)]"
              >
                {t("projects")}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-lg font-bold font-[family-name:var(--font-heading)]"
              >
                {t("contact")}
              </Link>
              <a
                href="https://hiram.work"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold text-[var(--accent)] font-[family-name:var(--font-heading)] inline-flex items-center gap-1"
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
