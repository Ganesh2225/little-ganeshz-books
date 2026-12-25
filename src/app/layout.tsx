import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Providers } from "@/components/layout/Providers";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { publishedBooks } from "@/data/catalog";
import { catalogJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('lgb-theme');
    var dark = stored === 'dark' || (stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://little-ganeshz-books.vercel.app"),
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
    "growing children's catalog",
    ...publishedBooks.map((book) => book.title),
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "https://little-ganeshz-books.vercel.app",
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${fredoka.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <JsonLd data={organizationJsonLd()} />
          <JsonLd data={websiteJsonLd()} />
          <JsonLd data={catalogJsonLd()} />
          <ScrollProgress />
          <IntroLoader />
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
