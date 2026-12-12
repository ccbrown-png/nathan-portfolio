import Image from "next/image";
import Link from "next/link";
import RobotArmBanner from "@/components/robot-arm-banner";
import { getProjectMedia } from "@/content/project-media";
import site from "@/content/site";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  const projects = getProjects();

  return (
    <>
      {/* Hero: text first, everything visible without scrolling. */}
      <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-20">
        <h1
          id="hero-heading"
          className="max-w-[18ch] font-display text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[1.02] [font-stretch:108%]"
        >
          {site.headline}
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed sm:text-xl">{site.intro.join(" ")}</p>
        <div className="mt-8 flex flex-wrap gap-3 font-display font-medium">
          <a
            href="#work"
            className="border-2 border-ink bg-ink px-5 py-2.5 text-paper transition-colors duration-100 hover:bg-signal hover:text-ink"
          >
            See my work
          </a>
          {/* TODO(content): /resume.pdf does not exist yet. Add the file to /public. */}
          <a href={site.resume} className="border-2 border-ink px-5 py-2.5 transition-colors duration-100 hover:bg-signal">
            Resume
          </a>
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading" className="border-t-2 border-ink">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="work-heading" className="font-display text-3xl font-semibold [font-stretch:108%] sm:text-4xl">
            My work
          </h2>
          <p className="mt-3 text-lg">Three projects. Click any one for the full story.</p>

          <ol className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {projects.map((project) => {
              const media = getProjectMedia(project.slug);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid h-full gap-5 md:grid-cols-12 md:gap-8 lg:flex lg:flex-col lg:gap-5"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface md:col-span-5">
                      <Image
                        src={project.heroImage}
                        alt={media?.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 360px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-7 lg:flex-1">
                      <h3 className="font-display text-xl font-semibold leading-snug [font-stretch:105%] decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">
                        {project.title}
                      </h3>
                      <p className="mt-3 leading-relaxed">{project.oneLiner}</p>
                      <span className="mt-4 self-start border-b-[3px] border-signal font-display font-medium transition-colors duration-100 group-hover:bg-signal lg:mt-auto lg:pt-1">
                        Read the case study <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <h2 id="contact-heading" className="font-display text-2xl font-semibold leading-snug [font-stretch:105%]">
            {site.seeking}
          </h2>
          {/* TODO(content): email and LinkedIn are placeholders until filled in content/site.ts. */}
          <ul className="flex gap-6 font-display text-lg font-medium">
            <li>
              <a href={`mailto:${site.email}`} className="text-link">
                Email
              </a>
            </li>
            <li>
              <a href={site.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <RobotArmBanner />
    </>
  );
}
