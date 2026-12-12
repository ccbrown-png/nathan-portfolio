import Link from "next/link";
import ClawHero from "@/components/ClawHero";
import { ProjectCard } from "@/components/project-card";
import site from "@/content/site";
import { getFeaturedProjects } from "@/lib/projects";

export default function HomePage() {
  const projects = getFeaturedProjects();

  return (
    <>
      <section className="border-b border-line">
        <h1 className="sr-only">{site.headline}</h1>
        <ClawHero projects={projects.map((project) => ({ title: project.title, url: `/projects/${project.slug}` }))} />
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Selected work / 01 to 03</p>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Featured projects</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">A selection of mechanical design, robotics, and hands-on engineering work.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-[#f7f8f8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Next step</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Let&apos;s build something useful.</h2>
          </div>
          <Link className="inline-flex w-fit items-center gap-3 border border-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={`mailto:${site.email}`}>
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
