import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectSlugs = getAllSlugs();

  const projectEntries = projectSlugs.map((slug) => ({
    url: `https://hiramlab.center/projects/${slug}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        en: `https://hiramlab.center/en/projects/${slug}`,
        es: `https://hiramlab.center/es/projects/${slug}`,
      },
    },
  }));

  return [
    {
      url: "https://hiramlab.center",
      lastModified: new Date(),
      alternates: {
        languages: {
          en: "https://hiramlab.center/en",
          es: "https://hiramlab.center/es",
        },
      },
    },
    {
      url: "https://hiramlab.center/projects",
      lastModified: new Date(),
      alternates: {
        languages: {
          en: "https://hiramlab.center/en/projects",
          es: "https://hiramlab.center/es/projects",
        },
      },
    },
    {
      url: "https://hiramlab.center/contact",
      lastModified: new Date(),
      alternates: {
        languages: {
          en: "https://hiramlab.center/en/contact",
          es: "https://hiramlab.center/es/contact",
        },
      },
    },
    ...projectEntries,
  ];
}
