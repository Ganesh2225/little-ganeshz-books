export const siteConfig = {
  name: "Little Ganeshz Books",
  shortName: "Little Ganeshz",
  tagline: "Screen-free preschool pencil practice for ages 3–5",
  description:
    "Little Ganeshz Books is a growing independent children's educational imprint creating screen-free preschool pencil-practice workbooks. The expanding Pencil Quest catalog helps ages 3–5 build pencil control, letters, numbers, mazes, and coloring confidence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://little-ganeshz-books.vercel.app",
  locale: "en_US",
  seriesName: "Pencil Quest Series",
  socialHandle: "@LittleGaneshzBooks",
  amazonMarketplace: "Amazon US",
} as const;

export const navLinks = [
  { href: "/#books", label: "Bookshelf", id: "books" },
  { href: "/#coming-soon", label: "Coming Soon", id: "coming-soon" },
  { href: "/#mission", label: "Mission & Vision", id: "mission" },
  { href: "/#categories", label: "Categories", id: "categories" },
  { href: "/#why-us", label: "Why Us", id: "why-us" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#contact", label: "Contact", id: "contact" },
] as const;
