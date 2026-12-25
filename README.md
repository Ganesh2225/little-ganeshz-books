# Little Ganeshz Books

Premium publishing website for **Little Ganeshz Books**, a growing independent children's educational imprint. The site presents the expanding Pencil Quest catalog: screen-free preschool pencil-practice workbooks for ages 3–5.

## Stack

- Next.js App Router + TypeScript (`strict`)
- Tailwind CSS
- Framer Motion for page UI motion, 3D book tilt, drawers, loaders, and page transitions
- Local optimized brand images in `public/images/`

## Published catalog

The bookshelf is driven by the catalog layer in `src/data/catalog.ts`, which reads published titles from `src/data/books.ts`. Adding a new published book only requires a new catalog entry plus its images. Current published titles are 108-page, 8.5" × 11" paperbacks for ages 3–5, $9.99 USD on Amazon US.

| Book | ASIN | ISBN-13 | Detail page |
| --- | --- | --- | --- |
| Truck Pencil Quest | `B0HWQH41PJ` | `979-8152313192` | `/books/truck-pencil-quest` |
| Dino Pencil Quest | `B0HWPTMNNT` | `979-8152299458` | `/books/dino-pencil-quest` |
| Ocean Pencil Quest | `B0HXDFPD8Q` | `979-8154760321` | `/books/ocean-pencil-quest` |
| Space Pencil Quest | `B0HX24BK1W` | `979-8154775516` | `/books/space-pencil-quest` |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Deploy to Vercel

This project is a standard Next.js app and needs no secret environment variables.

1. Push the repository to your Git host.
2. Import the project in Vercel.
3. Keep the default Next.js build settings (`npm run build`).
4. Optional: set `NEXT_PUBLIC_SITE_URL` to the live domain so metadata, sitemap, and JSON-LD use the production URL. If it is unset, the site falls back to `https://little-ganeshz-books.vercel.app`.

## Update copy

- Homepage headlines and section text live in `src/components/home/`.
- Shared brand strings live in `src/lib/site.ts`.
- Book titles, subtitles, ISBNs, ASINs, and Amazon URLs live in `src/data/books.ts`.

## Add a new book (example: Unicorn Pencil Quest)

1. Add optimized images:
   - Cover: `public/images/covers/unicorn-pencil-quest.webp`
   - Promo card: `public/images/promo/unicorn.webp`
   - Peek-inside spread: `public/images/peek/unicorn.webp`
   - Optional interior pages: `public/images/pages/unicorn-1.webp` and so on
2. Add a new object to the `books` array in `src/data/books.ts` with slug, ASIN, ISBN-13, exact subtitle, Amazon URL, character guide, and image paths.
3. If the new book needs a new theme key, add that theme to `BookTheme`. Filter chips, the bookshelf, sitemap, and `/books/[slug]` pages are generated from the catalog automatically.
4. The detail route `/books/unicorn-pencil-quest` is generated automatically from `generateStaticParams`.
5. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## Image notes

- Use the official standalone front covers for book cards and detail pages.
- Keep promo cards and peek-inside spreads as supporting gallery assets.
- Prefer WebP for page weight; `next/image` handles responsive sizes.

## Contact form

The contact form validates on the client and server, then saves the inquiry through `/api/inquiries`. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the deployment environment. The form does not send email itself.
