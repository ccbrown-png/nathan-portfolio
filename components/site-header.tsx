import Link from "next/link";
import site from "@/content/site";

export function SiteHeader() {
  const links = [
    { href: "/#work", label: "Work" },
    { href: "/about", label: "About" },
    // Resume appears once site.resume is set (see TODO in content/site.ts).
    ...(site.resume ? [{ href: site.resume, label: "Resume" }] : []),
  ];

  return (
    <header className="bg-night text-night-ink">
      <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" className="font-display text-xl font-bold [font-stretch:115%] hover:text-signal">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-6 font-display text-[0.95rem]">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="border-b-2 border-transparent pb-0.5 transition-colors duration-100 hover:border-signal focus-visible:outline-signal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
