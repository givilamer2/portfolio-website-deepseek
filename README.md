# Jiaqi Zhao — Portfolio

A personal portfolio for Jiaqi Zhao: selected work, an interactive journey map and timeline, awards, and a standardised one-page CV.

Live content is kept in one place, so the site and the CV stay in sync.

## Stack

- React 19 + TypeScript + Vite
- Leaflet + `leaflet.markercluster` for the journey map (OpenStreetMap tiles)
- `@react-pdf/renderer` for the A4 CV
- Self-hosted Fraunces, Manrope and IBM Plex Mono
- No CMS, no analytics, no cookies

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

`npm run build` runs `prebuild`, which regenerates `public/Jiaqi-Zhao-CV.pdf` from the data before building the site. The output is in `dist/`.

## Edit the content

Almost everything lives in [`src/data/profile.ts`](src/data/profile.ts):

- `profile` — name, email, location, hero copy
- `projects` — cards in the Work section
- `awards` — the award ledger
- `journeyStops` — timeline entries and map points
- `ganttLanes` — the compressed four-lane timeline
- `skills`, `interests`, `languages` — the About section
- `cv` — the content of the PDF CV

After changing CV content, regenerate the PDF:

```bash
npm run cv
```

The map points are intentionally approximate, and the Europe route is illustrative. To update them, edit the `points` array on a `journeyStops` entry.

## Images

- `public/images/qualitybuilds-shopee.webp`
- `public/images/qualitybuilds-akko.webp`
- `public/og.png`
- `public/favicon.svg`

The Quality Builds screenshots are the storefront images supplied for this portfolio. Replace them if the listings change.

## Deploy

Works as a static site on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or newer

If you deploy under a sub-path (for example `https://example.com/portfolio/`), set `base` in [`vite.config.ts`](vite.config.ts) to that path. Asset and CV links already use `import.meta.env.BASE_URL`.

After you know the final domain, make the social preview URL absolute in [`index.html`](index.html) (`og:image` and `twitter:image`) so link previews resolve correctly everywhere.

## A note on the map

The map uses standard OpenStreetMap raster tiles. That is fine for a personal portfolio at normal traffic; if the site gets a lot of traffic, move to a hosted tile provider and update the attribution and tile URL in [`src/components/JourneyMap.tsx`](src/components/JourneyMap.tsx).

## CV

The CV is a single-column A4 layout with standard fonts, designed to parse cleanly in applicant tracking systems. The source is [`src/cv/CVDocument.tsx`](src/cv/CVDocument.tsx), and the generated file is [`public/Jiaqi-Zhao-CV.pdf`](public/Jiaqi-Zhao-CV.pdf).
