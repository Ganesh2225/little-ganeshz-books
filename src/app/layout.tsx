import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { catalogJsonLd, organizationJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Little Ganeshz Books | Screen-Free Preschool Pencil Practice",
    template: "%s | Little Ganeshz Books",
  },
  description: siteConfig.description,
  keywords: [
    "Little Ganeshz Books",
    "preschool tracing books",
    "pencil control workbook",
    "ages 3-5",
    "screen-free learning",
    "Pencil Quest",
    "Truck Pencil Quest",
    "Dino Pencil Quest",
    "Ocean Pencil Quest",
    "Space Pencil Quest",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Little Ganeshz Books | Screen-Free Preschool Pencil Practice",
    description: siteConfig.description,
    images: [
      {
        url: "/images/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "Little Ganeshz Books Pencil Quest series",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Ganeshz Books | Screen-Free Preschool Pencil Practice",
    description: siteConfig.description,
    images: ["/images/og/default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={catalogJsonLd()} />
        <IntroLoader />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
