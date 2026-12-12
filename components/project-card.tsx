import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-colors hover:border-accent">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div className="relative aspect-[1.65] overflow-hidden border-b border-line bg-[#eceff1]">
          <Image
            src={project.heroImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
          />
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Project {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="mb-2 text-xs leading-5 text-muted">{project.context}</p>
          <h3 className="text-xl font-semibold leading-snug tracking-[-0.03em] text-ink group-hover:text-accent">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted">{project.oneLiner}</p>
          <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent" aria-hidden="true">
            Read case study →
          </span>
        </div>
      </Link>
    </article>
  );
}
