import Image from "next/image";
import Link from "next/link";
import ClawHero from "@/components/ClawHero";
import { getProjectMedia } from "@/content/project-media";
import site from "@/content/site";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  const projects = getProjects();

  return (
    <>
      <section className="bg-night text-night-ink" aria-labelledby="intro">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-12 lg:pt-14">
          <h1 id="intro" className="font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold leading-[1.06] [font-stretch:108%] lg:col-span-8">
            I&apos;m Nathan. I study mechanical engineering at {site.school} and build robot hardware, plus the code that drives it.
          </h1>
          <dl className="grid content-end gap-3 font-display text-sm lg:col-span-4">
            <div className="border-t border-night-ink/25 pt-2">
              <dt className="text-night-muted">Graduating</dt>
              <dd>{site.graduation}</dd>
            </div>
            <div className="border-t border-night-ink/25 pt-2">
              <dt className="text-night-muted">Looking for</dt>
              <dd className="first-letter:uppercase">{site.seeking}</dd>
            </div>
          </dl>
        </div>

        <ClawHero projects={projects.map((project) => ({ title: project.title, url: `/projects/${project.slug}` }))} />

        <p className="mx-auto max-w-6xl px-5 py-4 font-display text-sm text-night-muted sm:px-8">
          Each box on the belt is one case study. Point at a box to read its name, click to open it, or{" "}
          <a href="#work" className="text-night-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal focus-visible:outline-signal">
            go straight to the list
          </a>
          .
        </p>
      </section>

      <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="work-heading" className="font-display text-3xl font-semibold [font-stretch:108%] sm:text-4xl">
          Case studies
        </h2>
        <ol className="mt-8 border-t-2 border-ink">
          {projects.map((project, index) => {
            const media = getProjectMedia(project.slug);
            const lead = index === 0;
            return (
              <li key={project.slug} className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <div className={`bg-surface ${lead ? "md:col-span-7" : "md:col-span-5"}`}>
                  <Image
                    src={project.heroImage}
                    alt={media?.imageAlt ?? ""}
                    width={1200}
                    height={lead ? 675 : 900}
                    sizes={lead ? "(max-width: 768px) 100vw, 640px" : "(max-width: 768px) 100vw, 460px"}
                    className={`h-auto w-full object-cover ${lead ? "aspect-video" : "aspect-[4/3]"}`}
                  />
                </div>
                <div className={lead ? "md:col-span-5" : "md:col-span-7 lg:col-span-6"}>
                  <p className="font-mono text-[0.8rem] leading-5 text-muted">{project.context}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight [font-stretch:105%]">
                    <Link href={`/projects/${project.slug}`} className="text-link">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed">{project.oneLiner}</p>
                  <p className="mt-4 font-mono text-[0.75rem] leading-5 text-muted">{project.tags.join(" / ")}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
