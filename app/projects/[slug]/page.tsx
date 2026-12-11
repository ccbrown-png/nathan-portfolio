import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import site from "@/content/site";
import { getProject, getProjectNeighbors, getProjectSlugs, projectSections } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getProjectNeighbors(slug);

  return (
    <article>
      <header className="technical-grid border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-12 lg:px-10 lg:pb-14">
          <Link href="/#projects" className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            ← All projects
          </Link>
          <div className="mt-12 max-w-4xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">{project.date} / Project brief</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>
            <ul aria-label="Project tags" className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => <li key={tag} className="border border-line bg-paper/80 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">{tag}</li>)}
            </ul>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <figure className="relative aspect-[16/8] overflow-hidden border border-line bg-[#eceff1]">
          <Image src={project.cover} alt={`${project.title} cover image`} fill priority sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover" />
        </figure>

        <div className="mx-auto mt-12 max-w-3xl">
          {projectSections.map((heading, index) => (
            <section key={heading} className="grid gap-3 border-t border-line py-8 sm:grid-cols-[150px_1fr] sm:gap-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">0{index + 1} / {heading}</p>
              <div className="prose-engineering">
                <h2>{heading}</h2>
                <ReactMarkdown>{project.sections[heading]}</ReactMarkdown>
              </div>
            </section>
          ))}
        </div>

        <ProjectGallery slug={project.slug} title={project.title} cover={project.cover} />

        <nav aria-label="Project navigation" className="mt-12 grid border-y border-line sm:grid-cols-2">
          <div className="py-6 sm:pr-8">
            {previous && (
              <Link href={`/projects/${previous.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">← Previous project</span>
                <span className="mt-2 block text-lg font-semibold group-hover:text-accent">{previous.title}</span>
              </Link>
            )}
          </div>
          <div className="border-t border-line py-6 sm:border-l sm:border-t-0 sm:pl-8 sm:text-right">
            {next && (
              <Link href={`/projects/${next.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Next project →</span>
                <span className="mt-2 block text-lg font-semibold group-hover:text-accent">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}

function ProjectGallery({ slug, title, cover }: { slug: string; title: string; cover: string }) {
  const gallery = [cover.replace("cover.svg", "detail-01.svg"), cover.replace("cover.svg", "detail-02.svg")];

  return (
    <section aria-labelledby="gallery-heading" className="mt-14 border-t border-line pt-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Visual record</p>
          <h2 id="gallery-heading" className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Project gallery</h2>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">02 images</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {gallery.map((image, index) => (
          <figure key={image} className="relative aspect-[1.6] overflow-hidden border border-line bg-[#eceff1]">
            <Image src={image} alt={`${title} gallery placeholder ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
          </figure>
        ))}
      </div>
      <p className="sr-only">Gallery images are editable placeholders stored in public/projects/{slug}.</p>
    </section>
  );
}
