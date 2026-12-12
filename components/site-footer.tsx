import { NavLinks } from "@/components/nav-links";
import site from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-night text-night-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-night-ink/20 px-5 py-6 font-display text-sm sm:px-8">
        <p>
          {site.name}, {new Date().getFullYear()}
        </p>
        <nav aria-label="Footer">
          <NavLinks
            className="flex gap-5"
            linkClassName="underline decoration-signal decoration-2 underline-offset-4 hover:text-signal focus-visible:outline-signal"
          />
        </nav>
      </div>
    </footer>
  );
}
