import Link from "next/link";
import { navLinks } from "@/content/site";

/** The three site links, used in the header and the footer. */
export function NavLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={className}>
      {navLinks.map((link) => (
        <li key={link.href}>
          {link.href.endsWith(".pdf") ? (
            <a href={link.href} className={linkClassName}>
              {link.label}
            </a>
          ) : (
            <Link href={link.href} className={linkClassName}>
              {link.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
