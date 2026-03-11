import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllProjects } from "@/lib/projects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectsGrid from "@/components/ProjectsGrid";
import LocaleSuggester from "@/components/LocaleSuggester";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const projects = getAllProjects();

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="pt-24 pb-16 px-6 flex-1">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 font-[family-name:var(--font-heading)]">
            {t("title")}
          </h1>
          <ProjectsGrid projects={projects} />
        </div>
      </main>
      <Footer />
      <LocaleSuggester />
    </div>
  );
}
