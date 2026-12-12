import Link from "next/link";
import { NavLinks } from "@/components/nav-links";
import site from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-night-ink/15 bg-night text-night-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <Link href="/" className="whitespace-nowrap font-display text-base font-bold hover:text-signal focus-visible:outline-signal sm:text-xl sm:[font-stretch:110%]">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <NavLinks
            className="flex gap-3.5 font-display text-sm sm:gap-7 sm:text-[0.95rem]"
            linkClassName="border-b-2 border-transparent pb-0.5 transition-colors duration-100 hover:border-signal focus-visible:outline-signal"
          />
        </nav>
      </div>
    </header>
  );
}
