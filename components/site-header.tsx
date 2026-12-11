import Link from "next/link";
import site from "@/content/site";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume.pdf", label: "Resume" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-paper/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href="/"
          className="font-mono text-sm font-bold uppercase tracking-[0.16em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {site.name}<span className="text-accent">/</span>Engineering
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-6 sm:gap-9">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.13em] text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-xs"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
