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
export type ProjectLink = { label: string; url: string };

export type Project = {
  title: string;
  slug: string;
  order: number;
  oneLiner: string;
  tags: string[];
  context: string;
  /** Public paths, already resolved to /projects/<slug>/<file>. */
  heroVideo?: string;
  heroImage: string;
  links: ProjectLink[];
  sections: Record<ProjectSection, string>;
};

const mediaPath = (slug: string, file: string) => `/projects/${slug}/${file}`;

// A link is only shown once it has a real URL (not the unfilled placeholder).
const isLiveLink = (link: ProjectLink) => /^https?:\/\//.test(link.url) && !link.url.includes("PASTE_");

function parseProject(fileName: string): Project {
  const filePath = path.join(projectsDirectory, fileName);
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const slug = String(data.slug);
  const projectSections = Object.fromEntries(
    sections.map((heading) => {
      const match = content.match(
        new RegExp(`## ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n([\\s\\S]*?)(?=\\n## |$)`),
      );
      return [heading, match?.[1]?.trim() ?? ""];
    }),
  ) as Record<ProjectSection, string>;

  const links: ProjectLink[] = Array.isArray(data.links)
    ? data.links.map((l: { label?: unknown; url?: unknown }) => ({ label: String(l.label ?? ""), url: String(l.url ?? "") }))
    : [];

  return {
    title: String(data.title),
    slug,
    order: Number(data.order),
    oneLiner: String(data.oneLiner ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    context: String(data.context ?? ""),
    heroVideo: data.heroVideo ? mediaPath(slug, String(data.heroVideo)) : undefined,
    heroImage: mediaPath(slug, String(data.heroImage)),
    links: links.filter(isLiveLink),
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
