import type { Metadata } from "next";
import site from "@/content/site";

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://nathan-portfolio-liart.vercel.app";

const defaultImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Three of Nathan's robots: a soft robot arm, the BYU Mars Rover arm model and a line-following robot." };

/** Title, description, canonical URL and share image for one page. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Mechanical engineering portfolio`;
  const images = [image ?? defaultImage];
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type: "website", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
