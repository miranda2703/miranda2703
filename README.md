# Miranda — Season Calendar

A Next.js site with a season calendar, built as a static export.

## Structure

- `app/` — pages and global styles
- `components/Header.tsx` — top navigation bar
- `components/Footer.tsx` — page footer
- `components/SeasonCalendar.tsx` — events grouped by month
- `data/season.ts` — **edit this file to change the events shown on the site**

## Development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `./out` and can be hosted anywhere (GitHub Pages deployment is already configured in `.github/workflows/nextjs.yml` for pushes to `main`).
