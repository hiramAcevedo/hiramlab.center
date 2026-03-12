import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ProjectMeta {
  title: string;
  slug: string;
  description: string;
  status: "active" | "stable" | "mvp" | "development";
  license: string;
  stack: string[];
  category: "ai" | "web" | "tool" | "desktop";
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  image?: string;
  extraImages?: string[];
}

export interface Project extends ProjectMeta {
  content: string;
}

const contentDir = path.join(process.cwd(), "content/projects");

export function getAllProjects(): ProjectMeta[] {
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(contentDir, file), "utf-8");
      const { data } = matter(raw);
      return data as ProjectMeta;
    })
    .sort((a, b) => {
      const order = { active: 0, development: 1, stable: 2, mvp: 3 };
      return order[a.status] - order[b.status];
    });
}

export function getProjectBySlug(slug: string): Project | null {
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return { ...(data as ProjectMeta), content };
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(".mdx", ""));
}
