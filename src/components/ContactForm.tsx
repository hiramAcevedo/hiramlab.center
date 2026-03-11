"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Mail } from "lucide-react";

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.email(),
  subject: z.string().min(1),
  message: z.string().min(10).max(2000),
  honeypot: z.string().max(0),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { honeypot: "", subject: "collaboration" },
  });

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
          subject: data.subject,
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
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <input
          {...register("honeypot")}
          tabIndex={-1}
          autoComplete="off"
          className="absolute opacity-0 pointer-events-none h-0 w-0"
          aria-hidden="true"
        />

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

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-2">
            {t("subject")}
          </label>
          <select
            id="subject"
            {...register("subject")}
            className="w-full px-4 py-3 bg-[var(--surface-1)] border border-[var(--border)] rounded-lg focus:border-[var(--accent)] focus:outline-none transition-colors"
          >
            <option value="collaboration">{t("subjects.collaboration")}</option>
            <option value="job">{t("subjects.job")}</option>
            <option value="question">{t("subjects.question")}</option>
            <option value="other">{t("subjects.other")}</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            {t("message")}
          </label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder={t("messagePlaceholder")}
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
