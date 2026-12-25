export const siteConfig = {
  name: "Little Ganeshz Books",
  shortName: "Little Ganeshz",
  tagline: "Screen-free preschool pencil practice for ages 3–5",
  description:
    "Little Ganeshz Books is an independent children's educational imprint creating screen-free preschool pencil-practice workbooks. The Pencil Quest series helps ages 3–5 build pencil control, letters, numbers, mazes, and coloring confidence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://little-ganeshz-books.vercel.app",
  locale: "en_US",
  seriesName: "Pencil Quest Series",
  socialHandle: "@LittleGaneshzBooks",
  amazonMarketplace: "Amazon US",
} as const;

export const navLinks = [
  { href: "/#books", label: "Books" },
  { href: "/#inside", label: "Inside the Series" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;
