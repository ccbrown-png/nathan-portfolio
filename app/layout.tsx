import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import site from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://nathan-portfolio.vercel.app"),
  title: {
    default: `${site.name} | Mechanical Engineering`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | Mechanical Engineering`,
    description: site.description,
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: `${site.name} engineering portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Mechanical Engineering`,
    description: site.description,
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
