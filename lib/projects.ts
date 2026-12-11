import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const projectsDirectory = path.join(process.cwd(), "content/projects");
const sections = [
  "The Problem",
  "My Role",
  "What I Did",
  "Results",
  "What I'd Do Differently",
] as const;

export type ProjectSection = (typeof sections)[number];

export type Project = {
  title: string;
  slug: string;
  summary: string;
  date: string;
  tags: string[];
  cover: string;
  featured: boolean;
  order: number;
  body: string;
  sections: Record<ProjectSection, string>;
};

function parseProject(fileName: string): Project {
  const filePath = path.join(projectsDirectory, fileName);
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const projectSections = Object.fromEntries(
    sections.map((heading) => {
      const match = content.match(
        new RegExp(`## ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n([\\s\\S]*?)(?=\\n## |$)`),
      );
      return [heading, match?.[1]?.trim() ?? ""];
    }),
  ) as Record<ProjectSection, string>;

  return {
    title: String(data.title),
    slug: String(data.slug),
    summary: String(data.summary),
    date: String(data.date),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: String(data.cover),
    featured: Boolean(data.featured),
    order: Number(data.order),
    body: content,
    sections: projectSections,
  };
}

export function getProjects(): Project[] {
  return fs
    .readdirSync(projectsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(parseProject)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectSlugs(): string[] {
  return getProjects().map((project) => project.slug);
}

export function getProjectNeighbors(slug: string) {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.slug === slug);

  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

export const projectSections = sections;
