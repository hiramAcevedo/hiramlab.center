import { setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import Philosophy from "@/components/Philosophy";
import WhosHiram from "@/components/WhosHiram";
import Footer from "@/components/Footer";
import LocaleSuggester from "@/components/LocaleSuggester";
import { getFeaturedProjects } from "@/lib/projects";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "HiramLab",
      url: "https://hiramlab.center",
      founder: {
        "@type": "Person",
        name: "Hiram Acevedo",
        url: "https://hiram.work",
      },
      sameAs: [
        "https://github.com/HiramLab",
        "https://linkedin.com/company/hiramlab",
      ],
    },
    {
      "@type": "WebSite",
      name: "HiramLab",
      url: "https://hiramlab.center",
    },
  ],
};

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a href="#main" className="skip-to-content">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeaturedProjects projects={featuredProjects} />
        <Philosophy />
        <WhosHiram />
      </main>
      <Footer />
      <LocaleSuggester />
    </>
  );
}
