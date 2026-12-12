import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { HeroVideo } from "@/components/hero-video";
import { ProjectGallery } from "@/components/project-gallery";
import { getProjectMedia } from "@/content/project-media";
import site from "@/content/site";
import { getProject, getProjectNeighbors, getProjectSlugs, projectSections } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.oneLiner,
      images: [project.heroImage],
    },
  };
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const media = getProjectMedia(slug);
  const { previous, next } = getProjectNeighbors(slug);
  const hero = media?.hero ?? { alt: project.title, width: 1600, height: 900 };
  const portrait = hero.height > hero.width;
  const heroMediaClass = portrait
    ? "mx-auto block h-[min(80vh,720px)] w-auto max-w-full"
    : "block h-auto w-full";

  return (
    <article className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Link href="/" className={`font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent ${focusRing}`}>
        ← Back to home
      </Link>

      {/* 1. Hero */}
      <div className={`mt-6 overflow-hidden rounded-2xl border border-line ${portrait ? "bg-[#1d1d1d]" : "bg-[#eceff1]"}`}>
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
            sizes="(max-width: 1024px) 100vw, 1024px"
            className={heroMediaClass}
          />
        )}
      </div>

      {/* 2. Title, context, lead */}
      <header className="mt-10 max-w-[65ch] sm:mt-14">
        <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-sm leading-6 text-muted">{project.context}</p>
        <p className="mt-6 text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{project.oneLiner}</p>

        {/* 3. Tags */}
        <ul aria-label="Skills and tools" className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line bg-[#f7f8f8] px-3 py-1 text-xs font-medium text-muted">
              {tag}
            </li>
          ))}
        </ul>
      </header>

      {/* 4. Sections */}
      <div className="mt-14 max-w-[65ch] space-y-12 sm:mt-16 sm:space-y-14">
        {projectSections.map((heading) => (
          <section key={heading} className="case-study">
            <h2>{heading}</h2>
            <ReactMarkdown>{project.sections[heading]}</ReactMarkdown>
          </section>
        ))}
      </div>

      {/* 5. Gallery */}
      {media && media.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="mt-16 border-t border-line pt-10 sm:mt-20">
          <h2 id="gallery-heading" className="mb-8 text-2xl font-semibold tracking-[-0.03em]">Gallery</h2>
          <ProjectGallery base={`/projects/${slug}`} entries={media.gallery} />
        </section>
      )}

      {/* 6. Links */}
      {project.links.length > 0 && (
        <section aria-labelledby="links-heading" className="mt-14">
          <h2 id="links-heading" className="sr-only">Links</h2>
          <ul className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 7. Prev / next / home */}
      <nav aria-label="Project navigation" className="mt-16 border-t border-line pt-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            {previous && (
              <Link href={`/projects/${previous.slug}`} className={`group block ${focusRing}`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">← Previous project</span>
                <span className="mt-2 block text-lg font-semibold leading-snug group-hover:text-accent">{previous.title}</span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link href={`/projects/${next.slug}`} className={`group block ${focusRing}`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Next project →</span>
                <span className="mt-2 block text-lg font-semibold leading-snug group-hover:text-accent">{next.title}</span>
              </Link>
            )}
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link href="/" className={`font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent ${focusRing}`}>
            Back to home
          </Link>
        </div>
      </nav>
    </article>
  );
}
