import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { HeroVideo } from "@/components/hero-video";
import { ProjectGallery } from "@/components/project-gallery";
import { getProjectMedia } from "@/content/project-media";
import { getProject, getProjectNeighbors, getProjectSlugs, projectSections, type ProjectSection } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.oneLiner,
    path: `/projects/${slug}`,
    image: { url: project.heroImage, alt: getProjectMedia(slug)?.imageAlt ?? project.title },
  });
}

// Headings are stored in Title Case in the markdown; the site sets them in sentence case.
const headingLabel: Record<ProjectSection, string> = {
  "The Problem": "The problem",
  "My Role": "My role",
  "What I Did": "What I did",
  Results: "Results",
  "What I'd Do Differently": "What I'd do differently",
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const media = getProjectMedia(slug);
  const { previous, next } = getProjectNeighbors(slug);
  const hero = media?.hero ?? { alt: project.title, width: 1600, height: 900 };
  const portrait = hero.height > hero.width;
  const heroMediaClass = portrait ? "mx-auto block h-[min(78vh,720px)] w-auto max-w-full" : "block h-auto w-full";

  return (
    <article>
      {/* Hero media on the dark band, then title and lead on paper. */}
      <div className="bg-night text-night-ink">
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-5 sm:px-8">
          <Link href="/#work" className="font-display text-night-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal focus-visible:outline-signal">
            <span aria-hidden="true">← </span>Back to all work
          </Link>
        </div>
        <div className="mx-auto max-w-6xl sm:px-8">
          <div className={portrait ? "" : "bg-surface"}>
            {project.heroVideo ? (
              <HeroVideo
                src={project.heroVideo}
                poster={project.heroImage}
                label={hero.alt}
                width={hero.width}
                height={hero.height}
                className={heroMediaClass}
              />
            ) : (
              <Image
                src={project.heroImage}
                alt={hero.alt}
                width={hero.width}
                height={hero.height}
                priority
                sizes="(max-width: 1152px) 100vw, 1088px"
                className={heroMediaClass}
              />
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:py-14">
          <h1 className="font-display text-[clamp(1.9rem,4.2vw,3.25rem)] font-semibold leading-[1.06] [font-stretch:108%] lg:col-span-10">
            {project.title}
          </h1>
          <p className="font-display text-xl leading-snug sm:text-[1.6rem] lg:col-span-8 lg:col-start-4">{project.oneLiner}</p>
        </header>

        {projectSections.map((heading) => {
          const isResults = heading === "Results";
          return (
            <section
              key={heading}
              aria-labelledby={`s-${heading.replace(/\W+/g, "-")}`}
              className={`grid gap-3 border-b border-line lg:grid-cols-12 lg:gap-8 ${isResults ? "py-10 lg:py-12" : "py-8 lg:py-10"}`}
            >
              <h2
                id={`s-${heading.replace(/\W+/g, "-")}`}
                className="font-display text-xl font-semibold [font-stretch:105%] lg:col-span-3 lg:pt-1"
              >
                {headingLabel[heading]}
              </h2>
              <div className={`case-study max-w-[65ch] lg:col-span-8 ${isResults ? "border-l-4 border-signal pl-5" : ""}`}>
                <ReactMarkdown>{project.sections[heading]}</ReactMarkdown>
              </div>
            </section>
          );
        })}

        {media && media.gallery.length > 0 && (
          <section aria-labelledby="gallery-heading" className="py-10 lg:py-14">
            <h2 id="gallery-heading" className="mb-6 font-display text-xl font-semibold [font-stretch:105%]">
              Photos, video and figures
            </h2>
            <ProjectGallery base={`/projects/${slug}`} entries={media.gallery} />
          </section>
        )}

        {project.links.length > 0 && (
          <section aria-labelledby="links-heading" className="border-t border-line py-8">
            <h2 id="links-heading" className="mb-4 font-display text-xl font-semibold [font-stretch:105%]">
              Links
            </h2>
            <ul className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border-2 border-ink px-4 py-2 font-display text-sm font-medium transition-colors duration-100 hover:bg-signal"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav aria-label="More projects" className="mt-6 bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 font-display sm:grid-cols-2 sm:px-8">
          <div>
            {previous && (
              <Link href={`/projects/${previous.slug}`} className="text-link text-lg font-semibold leading-snug">
                <span aria-hidden="true">← </span>Previous: {previous.title}
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link href={`/projects/${next.slug}`} className="text-link text-lg font-semibold leading-snug">
                Next: {next.title}
                <span aria-hidden="true"> →</span>
              </Link>
            )}
          </div>
          <p className="sm:col-span-2">
            <Link href="/#work" className="text-link">
              Back to all work
            </Link>
          </p>
        </div>
      </nav>
    </article>
  );
}
