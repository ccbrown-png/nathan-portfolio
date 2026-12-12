import site from "@/content/site";

export function SiteFooter() {
  const contact = [
    site.email && { href: `mailto:${site.email}`, label: "Email" },
    site.linkedin && { href: site.linkedin, label: "LinkedIn" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="border-t-4 border-signal bg-night text-night-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-display text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {site.name}. Mechanical engineering at {site.school}, graduating {site.graduation}.
        </p>
        {/* TODO(content): real email and LinkedIn go in content/site.ts. Until then no contact links are shown. */}
        {contact.length > 0 && (
          <ul className="flex gap-5">
            {contact.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="underline decoration-signal decoration-2 underline-offset-4 hover:text-signal focus-visible:outline-signal">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
