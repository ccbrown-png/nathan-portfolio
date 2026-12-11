import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex h-full flex-col border border-line bg-paper transition-colors hover:border-accent">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label={`View project: ${project.title}`}
      >
        <div className="relative aspect-[1.65] overflow-hidden border-b border-line bg-[#eceff1]">
          <Image
            src={project.cover}
            alt={`${project.title} project placeholder`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
          <span className="absolute left-4 top-4 bg-paper/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Project {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <span>{project.date}</span>
            <span className="text-accent transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
          </div>
          <h3 className="text-xl font-semibold tracking-[-0.035em] text-ink sm:text-2xl">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted">{project.summary}</p>
          <ul aria-label="Project tags" className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
