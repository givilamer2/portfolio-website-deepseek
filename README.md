# Jiaqi Zhao — Portfolio

A personal portfolio for Jiaqi Zhao: selected work, an interactive journey map and timeline, awards, and a standardised one-page CV.

**Live:** https://deepseek.portfolio.jiaqiz.duckdns.org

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

## Deployment

The live site runs on the Oracle VM at `deepseek.portfolio.jiaqiz.duckdns.org`.

Pushing to `main` builds a `linux/arm64` image in GitHub Actions and pushes it to
`ghcr.io/givilamer2/portfolio-website-deepseek:<commit-sha>`. The deployment is
pinned in [`givilamer2/oracle-vm`](https://github.com/givilamer2/oracle-vm):

- `apps/portfolio-website-deepseek/` — the Deployment and Service
- `clusters/prod/apps/45-portfolio-website-deepseek.yaml` — the Argo CD Application
- `apps/ntnu-campus/templates/caddy.yaml` — the Caddy subdomain route

To release a change: push to `main`, wait for the image workflow, then bump the
image tag in `oracle-vm/apps/portfolio-website-deepseek/deployment.yaml` and push
`oracle-vm`. Argo CD does the rest.

The site can also be deployed as a plain static site:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or newer

If you deploy under a sub-path (for example `https://example.com/portfolio/`), set `base` in [`vite.config.ts`](vite.config.ts) to that path. Asset and CV links already use `import.meta.env.BASE_URL`.

The canonical URL and social preview image in [`index.html`](index.html) point at the Oracle VM domain. Update them if the site moves.

## A note on the map

The map uses standard OpenStreetMap raster tiles. That is fine for a personal portfolio at normal traffic; if the site gets a lot of traffic, move to a hosted tile provider and update the attribution and tile URL in [`src/components/JourneyMap.tsx`](src/components/JourneyMap.tsx).

## CV

The CV is a single-column A4 layout with standard fonts, designed to parse cleanly in applicant tracking systems. The source is [`src/cv/CVDocument.tsx`](src/cv/CVDocument.tsx), and the generated file is [`public/Jiaqi-Zhao-CV.pdf`](public/Jiaqi-Zhao-CV.pdf).
