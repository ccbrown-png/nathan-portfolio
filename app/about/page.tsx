import Link from "next/link";
import site from "@/content/site";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.name}: ${site.degree} at ${site.school}, graduating ${site.graduation}. Research, rover team and course projects, and the tools used in each.`,
  path: "/about",
});

// Short project names for the tools table, keyed by slug.
const shortName: Record<string, string> = {
  "soft-robot-shape-sensing": "Soft robot sensing",
  "mars-rover-arm-control": "Mars rover arm",
  "mechatronics-ball-robot": "Ball-handling robot",
};

export default function AboutPage() {
  const projects = getProjects();

  // Every tag from the case studies, with the projects it was used on.
  const tools = new Map<string, { slug: string; name: string }[]>();
  for (const project of projects) {
    for (const tag of project.tags) {
      const list = tools.get(tag) ?? [];
      list.push({ slug: project.slug, name: shortName[project.slug] ?? project.title });
      tools.set(tag, list);
    }
  }
  const toolRows = [...tools.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-10 border-b-2 border-ink py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <h1 className="font-display text-4xl font-semibold [font-stretch:110%] sm:text-5xl">About Nathan</h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
            Mechanical engineering student at {site.school}, graduating {site.graduation}, looking for {site.seeking}.
          </p>
          {/* TODO(content): a short bio in Nathan's own words (what he likes to work on, what he wants to do next). Do not write this for him. */}
        </div>
        <dl className="grid content-start gap-4 font-display lg:col-span-4 lg:col-start-9">
          <div className="border-t border-line pt-2">
            <dt className="text-sm text-muted">School</dt>
            <dd>{site.school}</dd>
          </div>
          <div className="border-t border-line pt-2">
            <dt className="text-sm text-muted">Degree</dt>
            <dd>{site.degree}, expected {site.graduation}</dd>
          </div>
          <div className="border-t border-line pt-2">
            <dt className="text-sm text-muted">Coursework shown here</dt>
            <dd>ME 537 (rover arm controller), mechatronics (ball-handling robot)</dd>
            {/* TODO(content): other relevant courses, only if Nathan lists them. */}
          </div>
        </dl>
      </div>

      <section aria-labelledby="where" className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:py-14">
        <h2 id="where" className="font-display text-xl font-semibold [font-stretch:105%] lg:col-span-3">
          Where the work happened
        </h2>
        <ol className="lg:col-span-9">
          {projects.map((project) => (
            <li key={project.slug} className="grid gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="font-display font-semibold">{project.context}</p>
                <p className="mt-1 text-muted">{project.title}</p>
              </div>
              <Link href={`/projects/${project.slug}`} className="text-link self-start font-display text-sm">
                Read the case study
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="tools" className="grid gap-6 py-10 lg:grid-cols-12 lg:py-14">
        <div className="lg:col-span-3">
          <h2 id="tools" className="font-display text-xl font-semibold [font-stretch:105%]">
            Tools and methods
          </h2>
          <p className="mt-2 text-sm text-muted">Each one, and the project where it was used.</p>
        </div>
        <div className="overflow-x-auto lg:col-span-9">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink font-display text-sm">
                <th scope="col" className="py-2 pr-4 font-semibold">Tool or method</th>
                <th scope="col" className="py-2 font-semibold">Used in</th>
              </tr>
            </thead>
            <tbody>
              {toolRows.map(([tool, used]) => (
                <tr key={tool} className="border-b border-line align-top">
                  <th scope="row" className="py-2 pr-4 font-mono text-[0.85rem] font-normal">{tool}</th>
                  <td className="py-2 font-display text-sm">
                    {used.map((u, i) => (
                      <span key={u.slug}>
                        {i > 0 && ", "}
                        <Link href={`/projects/${u.slug}`} className="text-link">
                          {u.name}
                        </Link>
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
