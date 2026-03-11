import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getProjectBySlug, getAllSlugs } from "@/lib/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectSheet from "@/components/ProjectSheet";
import LocaleSuggester from "@/components/LocaleSuggester";

export function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-6 blueprint-grid min-h-screen">
        <ProjectSheet
          title={project.title}
          description={project.description}
          status={project.status}
          license={project.license}
          stack={project.stack}
          liveUrl={project.liveUrl}
          repoUrl={project.repoUrl}
        >
          <MDXRemote source={project.content} />
        </ProjectSheet>
      </main>
      <Footer />
      <LocaleSuggester />
    </>
  );
}
