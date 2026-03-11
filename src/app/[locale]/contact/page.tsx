import { setRequestLocale, getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import LocaleSuggester from "@/components/LocaleSuggester";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="pt-24 pb-16 px-6 flex-1">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 font-[family-name:var(--font-heading)]">
            {t("title")}
          </h1>
          <p className="text-[var(--ink)]/50 mb-10">{t("subtitle")}</p>
          <ContactForm />
        </div>
      </main>
      <Footer />
      <LocaleSuggester />
    </div>
  );
}
