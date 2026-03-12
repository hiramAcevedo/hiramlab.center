"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Mail,
  Handshake,
  Mic2,
  Megaphone,
  ArrowRight,
  Briefcase,
} from "lucide-react";

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.email(),
  category: z.string().min(1),
  organization: z.string().max(200).optional(),
  message: z.string().min(10).max(2000),
  honeypot: z.string().max(0),
});

type FormData = z.infer<typeof schema>;

const tabs = [
  { key: "collaboration", icon: Handshake },
  { key: "conference", icon: Mic2 },
  { key: "brand", icon: Megaphone },
] as const;

export default function ContactForm() {
  const t = useTranslations("contact");
  const [activeTab, setActiveTab] = useState<string>("collaboration");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { honeypot: "", category: "collaboration" },
  });

  const switchTab = (tab: string) => {
    setActiveTab(tab);
    setValue("category", tab);
  };

  const onSubmit = async (data: FormData) => {
    if (data.honeypot) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: `[${data.category.toUpperCase()}] ${data.organization ? `from ${data.organization}` : "HiramLab Contact"}`,
          message: data.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <div>
      {/* Hiring redirect banner */}
      <a
        href="https://hiram.work#contact"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-3 mb-8 p-4 border border-[var(--accent)]/20 rounded-xl bg-[var(--accent)]/5 hover:bg-[var(--accent)]/10 transition-colors group"
      >
        <div className="flex items-center gap-3">
          <Briefcase size={20} className="text-[var(--accent)] shrink-0" />
          <div>
            <p className="text-sm font-semibold font-[family-name:var(--font-heading)]">
              {t("hiringTitle")}
            </p>
            <p className="text-xs text-[var(--ink)]/50">
              {t("hiringDesc")}
            </p>
          </div>
        </div>
        <ArrowRight
          size={16}
          className="text-[var(--accent)] shrink-0 group-hover:translate-x-1 transition-transform"
        />
      </a>

      {/* Category tabs */}
      <div className="flex gap-1 p-1 bg-[var(--surface-1)] rounded-xl mb-8 overflow-x-auto">
        {tabs.map(({ key, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => switchTab(key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all font-[family-name:var(--font-heading)] flex-1 justify-center ${
              activeTab === key
                ? "bg-[var(--bg)] text-[var(--ink)] shadow-sm"
                : "text-[var(--ink)]/50 hover:text-[var(--ink)]/70"
            }`}
          >
            <Icon size={16} />
            {t(`tabs.${key}`)}
          </button>
        ))}
      </div>

      {/* Tab description */}
      <AnimatePresence mode="wait">
        <motion.p
          key={activeTab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15 }}
          className="text-sm text-[var(--ink)]/40 mb-6"
        >
          {t(`tabDesc.${activeTab}`)}
        </motion.p>
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <input
          {...register("honeypot")}
          tabIndex={-1}
          autoComplete="off"
          className="absolute opacity-0 pointer-events-none h-0 w-0"
          aria-hidden="true"
        />
        <input type="hidden" {...register("category")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              {t("name")}
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder={t("namePlaceholder")}
              className="w-full px-4 py-3 bg-[var(--surface-1)] border border-[var(--border)] rounded-lg focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              {t("email")}
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder={t("emailPlaceholder")}
              className="w-full px-4 py-3 bg-[var(--surface-1)] border border-[var(--border)] rounded-lg focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="organization" className="block text-sm font-medium mb-2">
            {t("organization")} <span className="text-[var(--ink)]/30 font-normal">({t("optional")})</span>
          </label>
          <input
            id="organization"
            type="text"
            {...register("organization")}
            placeholder={t("orgPlaceholder")}
            className="w-full px-4 py-3 bg-[var(--surface-1)] border border-[var(--border)] rounded-lg focus:border-[var(--accent)] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            {t("message")}
          </label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder={t(`messagePlaceholders.${activeTab}`)}
            className="w-full px-4 py-3 bg-[var(--surface-1)] border border-[var(--border)] rounded-lg focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 font-[family-name:var(--font-heading)]"
        >
          <Send size={16} />
          {status === "sending" ? t("sending") : t("send")}
        </button>

        <AnimatePresence>
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-green-600 text-sm"
            >
              <CheckCircle size={16} />
              {t("success")}
            </motion.div>
          )}
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-red-500 text-sm"
            >
              <AlertCircle size={16} />
              {t("error")}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      <div className="mt-8 pt-6 border-t border-[var(--border)]">
        <a
          href="mailto:admin@hiramlab.center"
          className="flex items-center gap-2 text-sm text-[var(--ink)]/50 hover:text-[var(--ink)] transition-colors"
        >
          <Mail size={16} />
          admin@hiramlab.center
        </a>
      </div>
    </div>
  );
}
