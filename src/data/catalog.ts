import { books, type Book, type BookTheme } from "@/data/books";

export type CatalogStatus = "published" | "coming-soon";

export type CatalogBook = Book & {
  status: CatalogStatus;
  series: string;
  ageGroup: string;
  category: string;
};

export type PublishingCategory = {
  id: string;
  title: string;
  detail: string;
};

export type UpcomingTheme = {
  id: string;
  title: string;
  detail: string;
};

const publishedCatalog: CatalogBook[] = books.map((book) => ({
  ...book,
  status: "published",
  series: "Pencil Quest",
  ageGroup: book.ages,
  category: book.themeLabel,
}));

export const catalogBooks: CatalogBook[] = publishedCatalog;

export const publishedBooks: CatalogBook[] = catalogBooks.filter(
  (book) => book.status === "published",
);

export const comingSoonBooks: CatalogBook[] = catalogBooks.filter(
  (book) => book.status === "coming-soon",
);

export const publishingCategories: PublishingCategory[] = [
  {
    id: "pencil-control",
    title: "Preschool Pencil Control & Tracing",
    detail:
      "Progressive lines, curves, and theme paths that train a steady preschool grip before formal writing.",
  },
  {
    id: "early-literacy",
    title: "Early Literacy & Alphabet",
    detail:
      "Uppercase and lowercase letter practice sized for little hands, with clear starting dots and friendly guides.",
  },
  {
    id: "early-math",
    title: "Numbers & Early Math",
    detail:
      "Counting and number tracing that help preschoolers build early number confidence at a calm table pace.",
  },
  {
    id: "mazes",
    title: "Mazes & Problem Solving",
    detail:
      "Playful mazes that reward focus, planning, and pencil control after tracing practice.",
  },
  {
    id: "coloring",
    title: "Creative Coloring & Activity Books",
    detail:
      "Coloring and activity pages that keep practice joyful while children build fine-motor confidence.",
  },
  {
    id: "story-adventure",
    title: "Story & Adventure Workbooks",
    detail:
      "Character-led learning adventures that make preschool practice feel like a story worth finishing.",
  },
];

export const upcomingThemes: UpcomingTheme[] = [
  {
    id: "new-pencil-quests",
    title: "New pencil-control adventures",
    detail:
      "Additional screen-free tracing journeys are in development for the growing Little Ganeshz Books library.",
  },
  {
    id: "literacy-math",
    title: "More literacy and early math practice",
    detail:
      "Future workbooks will continue alphabet and number learning for preschool and early classroom use.",
  },
  {
    id: "activity-story",
    title: "Activity and story-led workbooks",
    detail:
      "The imprint is preparing new learning adventures across coloring, mazes, and character-guided practice.",
  },
];

export function getPublishedBookBySlug(slug: string): CatalogBook | undefined {
  return publishedBooks.find((book) => book.slug === slug);
}

export function getRelatedPublishedBooks(slug: string): CatalogBook[] {
  return publishedBooks.filter((book) => book.slug !== slug);
}

export function getCatalogThemes(): { id: "all" | BookTheme; label: string }[] {
  const seen = new Map<BookTheme, string>();

  for (const book of publishedBooks) {
    if (!seen.has(book.theme)) {
      seen.set(book.theme, book.themeLabel);
    }
  }

  return [
    { id: "all", label: "All books" },
    ...Array.from(seen, ([id, label]) => ({ id, label })),
  ];
}

export function getCatalogSeries(): { id: "all" | string; label: string }[] {
  const series = Array.from(new Set(publishedBooks.map((book) => book.series)));

  return [
    { id: "all", label: "All series" },
    ...series.map((name) => ({ id: name, label: name })),
  ];
}
