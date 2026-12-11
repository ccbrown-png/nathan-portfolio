import Link from "next/link";
import site from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>Designed and built by {site.name} · {site.location}</p>
        <div className="flex items-center gap-5">
          <Link className="transition-colors hover:text-accent" href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </Link>
          <Link className="transition-colors hover:text-accent" href={`mailto:${site.email}`}>
            Email <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
