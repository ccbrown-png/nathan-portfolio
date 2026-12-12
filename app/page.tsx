import Link from "next/link";
import ClawHero from "@/components/ClawHero";
import { ProjectCard } from "@/components/project-card";
import site from "@/content/site";
import { getFeaturedProjects } from "@/lib/projects";

export default function HomePage() {
  const projects = getFeaturedProjects();

  return (
    <>
      <section className="technical-grid border-b border-line">
        <div className="mx-auto grid min-h-[540px] max-w-7xl items-end gap-12 px-6 pb-16 pt-20 md:grid-cols-[1fr_260px] md:items-center md:py-24 lg:px-10">
          <div>
            <p className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="h-px w-8 bg-accent" />
              Mechanical Engineering · {site.location}
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-ink sm:text-6xl md:text-7xl lg:text-[88px]">
              {site.headline}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">{site.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-3 bg-accent px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#1749b8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink" href={site.resume}>
                View Resume <span aria-hidden="true">↗</span>
              </Link>
              <Link className="inline-flex items-center gap-3 border border-line bg-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={`mailto:${site.email}`}>
                Contact <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="hidden border-l border-line pl-6 font-mono text-[11px] leading-6 text-muted md:block">
            <p className="text-accent">ENGINEER / 001</p>
            <p className="mt-5 border-t border-line pt-4 uppercase tracking-[0.12em]">Focus areas</p>
            <p className="mt-2">Robotics</p>
            <p>Mechanical systems</p>
            <p>Aerospace</p>
            <p className="mt-5 border-t border-line pt-4 uppercase tracking-[0.12em]">Available</p>
            <p className="mt-2">May 2027 graduate</p>
            <p>Los Angeles, CA</p>
          </div>
        </div>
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
