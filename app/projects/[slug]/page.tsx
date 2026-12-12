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
      {/* Title block sits on the dark band so the hero reads as one first screen. */}
      <header className="bg-night text-night-ink">
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-6 sm:px-8 sm:pt-8">
          <Link href="/#work" className="font-display text-sm text-night-muted hover:text-signal focus-visible:outline-signal">
            ← All case studies
          </Link>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <h1 className="font-display text-[clamp(1.9rem,4.2vw,3.25rem)] font-semibold leading-[1.06] [font-stretch:108%] lg:col-span-8">
              {project.title}
            </h1>
            <p className="font-mono text-[0.8rem] leading-5 text-night-muted lg:col-span-4 lg:self-end">{project.context}</p>
          </div>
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
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Lead and tags, offset to the text column */}
        <div className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:py-14">
          <p className="font-display text-xl leading-snug sm:text-[1.6rem] lg:col-span-8 lg:col-start-4">{project.oneLiner}</p>
          <p className="font-mono text-[0.75rem] leading-5 text-muted lg:col-span-8 lg:col-start-4">
            <span className="sr-only">Skills and tools: </span>
            {project.tags.join(" / ")}
          </p>
        </div>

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
          <section aria-label="Links" className="border-t border-line py-8">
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

      <nav aria-label="More case studies" className="mt-6 bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8">
          <div>
            {previous && (
              <Link href={`/projects/${previous.slug}`} className="group block">
                <span className="font-display text-sm text-muted">← Previous</span>
                <span className="mt-1 block font-display text-lg font-semibold leading-snug group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                  {previous.title}
                </span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link href={`/projects/${next.slug}`} className="group block">
                <span className="font-display text-sm text-muted">Next →</span>
                <span className="mt-1 block font-display text-lg font-semibold leading-snug group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
          <p className="font-display text-sm sm:col-span-2">
            <Link href="/" className="text-link">
              Back to home
            </Link>
          </p>
        </div>
      </nav>
    </article>
  );
}
