export type BookTheme = "truck" | "dino" | "ocean" | "space";

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  shortTitle: string;
  seriesNumber: number;
  asin: string;
  isbn13: string;
  amazonUrl: string;
  character: string;
  theme: BookTheme;
  themeLabel: string;
  ages: string;
  pages: number;
  trimSize: string;
  price: string;
  format: string;
  tagline: string;
  summary: string;
  highlights: string[];
  skills: { title: string; detail: string }[];
  cover: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  promo: string;
  promoAlt: string;
  peek: string;
  peekAlt: string;
  pagesPreview: { src: string; alt: string; caption: string }[];
  accent: string;
  accentSoft: string;
};

export const books: Book[] = [
  {
    slug: "truck-pencil-quest",
    title: "Truck Pencil Quest",
    subtitle:
      "Truck Tracing Book for Kids Ages 3–5 — Pencil Control Paths, Letters A–Z, Numbers 1–20, Mazes & Coloring for Preschool and Kindergarten",
    shortTitle: "Truck",
    seriesNumber: 1,
    asin: "B0HWQH41PJ",
    isbn13: "979-8152313192",
    amazonUrl: "https://www.amazon.com/dp/B0HWQH41PJ",
    character: "Tug",
    theme: "truck",
    themeLabel: "Trucks & Roads",
    ages: "3–5",
    pages: 108,
    trimSize: '8.5" × 11"',
    price: "$9.99",
    format: "Large-format paperback",
    tagline: "Trace roads, letters A–Z, numbers 1–20, and mazes with Tug.",
    summary:
      "Truck Pencil Quest is Book 1 in the Pencil Quest series. Tug the truck guides preschoolers through progressive road paths, uppercase and lowercase letters, counting, construction mazes, and truck coloring pages, then celebrates the finish with a Completion Certificate.",
    highlights: [
      "Progressive truck-road pencil control paths",
      "Uppercase and lowercase letters A–Z with big starting dots",
      "Numbers 1–20 and counting practice",
      "Construction mazes and truck coloring pages",
      "Completion Certificate to celebrate the finish",
    ],
    skills: [
      {
        title: "Pencil control",
        detail: "Road lines, curves, and shapes that train a steady preschool grip.",
      },
      {
        title: "Letters A–Z",
        detail: "Uppercase and lowercase tracing with clear starting dots and arrows.",
      },
      {
        title: "Numbers 1–20",
        detail: "Counting and number tracing sized for little hands.",
      },
      {
        title: "Mazes and coloring",
        detail: "Construction mazes and truck coloring pages that reward focus.",
      },
    ],
    cover: "/images/covers/truck-pencil-quest.webp",
    coverAlt: "Official front cover of Truck Pencil Quest featuring Tug the smiling red truck",
    coverWidth: 1000,
    coverHeight: 1293,
    promo: "/images/promo/truck.webp",
    promoAlt: "Truck Pencil Quest promotional card with cover and peek-inside pages",
    peek: "/images/peek/truck.webp",
    peekAlt: "Peek inside Truck Pencil Quest showing pencil control, letters, mazes, and coloring pages",
    pagesPreview: [
      {
        src: "/images/pages/truck-1.webp",
        alt: "Truck Pencil Quest page Bumpy Mountains tracing paths",
        caption: "Pencil control paths",
      },
      {
        src: "/images/pages/truck-2.webp",
        alt: "Truck Pencil Quest letter A tracing page with an ambulance",
        caption: "Letters A–Z",
      },
      {
        src: "/images/pages/truck-3.webp",
        alt: "Truck Pencil Quest Rescue Run maze page",
        caption: "Mazes",
      },
      {
        src: "/images/pages/truck-4.webp",
        alt: "Truck Pencil Quest Big Bulldozer coloring page",
        caption: "Coloring and facts",
      },
    ],
    accent: "#F97316",
    accentSoft: "#FFF1E6",
  },
  {
    slug: "dino-pencil-quest",
    title: "Dino Pencil Quest",
    subtitle:
      "Dinosaur Tracing Book for Kids Ages 3–5 — Pencil Control Paths, Letters A–Z, Numbers 1–20, Mazes & Coloring for Preschool and Kindergarten",
    shortTitle: "Dino",
    seriesNumber: 2,
    asin: "B0HWPTMNNT",
    isbn13: "979-8152299458",
    amazonUrl: "https://www.amazon.com/dp/B0HWPTMNNT",
    character: "Pip",
    theme: "dino",
    themeLabel: "Dinosaurs",
    ages: "3–5",
    pages: 108,
    trimSize: '8.5" × 11"',
    price: "$9.99",
    format: "Large-format paperback",
    tagline: "Trace dino trails, letters A–Z, numbers 1–20, and mazes with Pip.",
    summary:
      "Dino Pencil Quest is Book 2 in the Pencil Quest series. Pip the dinosaur leads preschoolers along prehistoric tracing trails, through letters and numbers, into dino mazes and coloring pages, and on to a Completion Certificate.",
    highlights: [
      "Prehistoric dinosaur tracing trails",
      "Uppercase and lowercase letters A–Z",
      "Numbers 1–20 practice",
      "Dino mazes and coloring pages",
      "Completion Certificate to celebrate the finish",
    ],
    skills: [
      {
        title: "Pencil control",
        detail: "Zigzag, curve, and trail paths inspired by dinosaur country.",
      },
      {
        title: "Letters A–Z",
        detail: "Uppercase and lowercase tracing with starting dots and friendly dino words.",
      },
      {
        title: "Numbers 1–20",
        detail: "Counting practice that builds early number confidence.",
      },
      {
        title: "Mazes and coloring",
        detail: "Volcano mazes and dinosaur coloring pages for playful focus.",
      },
    ],
    cover: "/images/covers/dino-pencil-quest.webp",
    coverAlt: "Official front cover of Dino Pencil Quest featuring Pip the green dinosaur holding a pencil",
    coverWidth: 1000,
    coverHeight: 1293,
    promo: "/images/promo/dino.webp",
    promoAlt: "Dino Pencil Quest promotional card with cover and peek-inside pages",
    peek: "/images/peek/dino.webp",
    peekAlt: "Peek inside Dino Pencil Quest showing tracing trails, letters, mazes, and coloring pages",
    pagesPreview: [
      {
        src: "/images/pages/dino-1.webp",
        alt: "Dino Pencil Quest page Rocky Mountains tracing paths",
        caption: "Pencil control paths",
      },
      {
        src: "/images/pages/dino-2.webp",
        alt: "Dino Pencil Quest letter A tracing page with an Ankylosaurus",
        caption: "Letters A–Z",
      },
      {
        src: "/images/pages/dino-3.webp",
        alt: "Dino Pencil Quest Volcano Run maze page",
        caption: "Mazes",
      },
      {
        src: "/images/pages/dino-4.webp",
        alt: "Dino Pencil Quest Snack Time stegosaurus coloring page",
        caption: "Coloring and facts",
      },
    ],
    accent: "#0D9488",
    accentSoft: "#E6F7F5",
  },
  {
    slug: "ocean-pencil-quest",
    title: "Ocean Pencil Quest",
    subtitle:
      "Ocean Tracing Book for Kids Ages 3-5: Letters A-Z, Numbers 1-20, Pencil Control Paths, Mazes & Sea Creature Coloring Pages",
    shortTitle: "Ocean",
    seriesNumber: 3,
    asin: "B0HXDFPD8Q",
    isbn13: "979-8154760321",
    amazonUrl: "https://www.amazon.com/dp/B0HXDFPD8Q",
    character: "Ollie",
    theme: "ocean",
    themeLabel: "Ocean",
    ages: "3–5",
    pages: 108,
    trimSize: '8.5" × 11"',
    price: "$9.99",
    format: "Large-format paperback",
    tagline: "Trace undersea waves, letters A–Z, numbers 1–20, and mazes with Ollie.",
    summary:
      "Ocean Pencil Quest is Book 3 in the Pencil Quest series. Ollie the octopus guides preschoolers through undersea wave paths, letters, numbers, ocean mazes, and sea-creature coloring pages, ending with a Completion Certificate.",
    highlights: [
      "Undersea wave tracing paths",
      "Uppercase and lowercase letters A–Z",
      "Numbers 1–20 practice",
      "Ocean mazes and sea-creature coloring pages",
      "Completion Certificate to celebrate the finish",
    ],
    skills: [
      {
        title: "Pencil control",
        detail: "Gentle ocean waves and curves that build smooth pencil movement.",
      },
      {
        title: "Letters A–Z",
        detail: "Uppercase and lowercase tracing with ocean words sized for preschoolers.",
      },
      {
        title: "Numbers 1–20",
        detail: "Counting and number tracing with an undersea theme.",
      },
      {
        title: "Mazes and coloring",
        detail: "Treasure mazes and sea-creature coloring pages, plus a certificate.",
      },
    ],
    cover: "/images/covers/ocean-pencil-quest.webp",
    coverAlt: "Official front cover of Ocean Pencil Quest featuring Ollie the purple octopus holding a pencil",
    coverWidth: 900,
    coverHeight: 1164,
    promo: "/images/promo/ocean.webp",
    promoAlt: "Ocean Pencil Quest promotional card with cover and peek-inside pages",
    peek: "/images/peek/ocean.webp",
    peekAlt: "Peek inside Ocean Pencil Quest showing wave paths, letters, mazes, and coloring pages",
    pagesPreview: [
      {
        src: "/images/pages/ocean-1.webp",
        alt: "Ocean Pencil Quest gentle ocean wave tracing page",
        caption: "Ocean paths",
      },
      {
        src: "/images/pages/ocean-2.webp",
        alt: "Ocean Pencil Quest letter A tracing page for Angelfish",
        caption: "Letters A–Z",
      },
      {
        src: "/images/pages/ocean-3.webp",
        alt: "Ocean Pencil Quest ocean maze to help Ollie find treasure",
        caption: "Mazes",
      },
      {
        src: "/images/pages/ocean-4.webp",
        alt: "Ocean Pencil Quest Color Ollie the Octopus page",
        caption: "Coloring and certificate",
      },
    ],
    accent: "#0284C7",
    accentSoft: "#E0F2FE",
  },
  {
    slug: "space-pencil-quest",
    title: "Space Pencil Quest",
    subtitle:
      "Space Tracing Book for Kids Ages 3–5: Lines, Shapes, Letters A–Z, Numbers 1–20, Mazes & Outer Space Coloring",
    shortTitle: "Space",
    seriesNumber: 4,
    asin: "B0HX24BK1W",
    isbn13: "979-8154775516",
    amazonUrl: "https://www.amazon.com/dp/B0HX24BK1W",
    character: "Astro",
    theme: "space",
    themeLabel: "Space",
    ages: "3–5",
    pages: 108,
    trimSize: '8.5" × 11"',
    price: "$9.99",
    format: "Large-format paperback",
    tagline: "Trace rocket and planet paths, letters A–Z, numbers 1–20, and mazes with Astro.",
    summary:
      "Space Pencil Quest is Book 4 in the Pencil Quest series. Astro the bear astronaut leads preschoolers through rocket and planet tracing paths, shapes, letters, numbers, outer-space mazes, and coloring pages, then a Completion Certificate.",
    highlights: [
      "Rocket and planet tracing paths",
      "Shapes plus uppercase and lowercase letters A–Z",
      "Numbers 1–20 practice",
      "Outer-space mazes and coloring pages",
      "Completion Certificate to celebrate the finish",
    ],
    skills: [
      {
        title: "Pencil control",
        detail: "Rocket, orbit, and planet paths that practice lines, curves, and shapes.",
      },
      {
        title: "Letters A–Z",
        detail: "Uppercase and lowercase tracing with space words and starting guides.",
      },
      {
        title: "Numbers 1–20",
        detail: "Counting practice that keeps little astronauts moving forward.",
      },
      {
        title: "Mazes and coloring",
        detail: "Moon mazes and astronaut coloring pages, plus a certificate.",
      },
    ],
    cover: "/images/covers/space-pencil-quest.webp",
    coverAlt: "Official front cover of Space Pencil Quest featuring Astro the bear astronaut holding a pencil",
    coverWidth: 900,
    coverHeight: 1164,
    promo: "/images/promo/space.webp",
    promoAlt: "Space Pencil Quest promotional card with cover and peek-inside pages",
    peek: "/images/peek/space.webp",
    peekAlt: "Peek inside Space Pencil Quest showing rocket paths, letters, mazes, and coloring pages",
    pagesPreview: [
      {
        src: "/images/pages/space-1.webp",
        alt: "Space Pencil Quest gentle orbit waves tracing page",
        caption: "Rocket paths",
      },
      {
        src: "/images/pages/space-2.webp",
        alt: "Space Pencil Quest letter A tracing page for Astronaut",
        caption: "Letters A–Z",
      },
      {
        src: "/images/pages/space-3.webp",
        alt: "Space Pencil Quest Rocket to the Moon maze page",
        caption: "Mazes",
      },
      {
        src: "/images/pages/space-4.webp",
        alt: "Space Pencil Quest Color Astro the Astronaut Bear page",
        caption: "Coloring and certificate",
      },
    ],
    accent: "#1E3A5F",
    accentSoft: "#E8EEF6",
  },
];

export const bookThemes: { id: "all" | BookTheme; label: string }[] = [
  { id: "all", label: "All books" },
  { id: "truck", label: "Truck" },
  { id: "dino", label: "Dino" },
  { id: "ocean", label: "Ocean" },
  { id: "space", label: "Space" },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function getRelatedBooks(slug: string): Book[] {
  return books.filter((book) => book.slug !== slug);
}
