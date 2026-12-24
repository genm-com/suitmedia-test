# Suitmedia — Ideas List

Frontend test for Suitmedia (Binus Enrichment Program: Frontend Developer Intern).
A list page built with **Next.js (App Router) + TypeScript**.

## Features (per the brief)

1. **Header** — fixed; hides on scroll down, reappears on scroll up with a slightly
   translucent background; the active menu item (Ideas) is highlighted.
2. **Banner** — a single CMS-swappable image with a CSS-generated slanted bottom
   edge (the source image is never edited), plus a parallax effect between the
   image and the text on scroll.
3. **List post**
   - Working sort (Newest / Oldest) and items-per-page (10 / 20 / 50).
   - State (sort, size, page) is stored in the **URL**, so it survives a refresh
     and is shareable.
   - Consistent thumbnail ratio (`aspect-ratio`), native lazy loading, and titles
     clamped to 3 lines with an ellipsis.
   - "Showing X - Y of Z" and pagination driven by the API meta.
4. **API** — the Suitmedia API is proxied through a same-origin Next.js route
   handler (`/api/ideas`) to avoid CORS and the upstream 405.

## Note on thumbnails

The API returns image URLs on `assets.suitdev.com`, but that host responds
`403 Forbidden` to every external client (verified from a browser, a server-side
fetch, and multiple networks/regions) — the block is IP/CDN based, so a
server-side image proxy is refused too. Each card requests the real image and,
if it is refused, falls back to a clean grey placeholder while keeping a
consistent aspect ratio. The data (titles, dates, ordering) loads correctly.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Project structure

```
app/
  api/ideas/route.ts   # server-side proxy to the Suitmedia API
  layout.tsx           # root layout + Header
  page.tsx             # renders the Ideas page
components/            # Header, Banner, Toolbar, PostCard, Pagination, IdeasPage
lib/                  # types, api client, date formatting
```

## Tech

Next.js 14, React 18, TypeScript, CSS Modules.
