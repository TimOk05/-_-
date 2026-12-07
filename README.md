# Studio Ells website concept

A responsive, static demonstration for Studio Ells, based on the client brief EN-011-13 and user-supplied Instagram screenshots. British English, forest green and warm gold, real portfolio photographs, current Solo treatment prices, two salon locations, booking handoff and a browser-only enquiry composer.

## Local development

Requires Node.js 22+ and npm.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open http://127.0.0.1:4187/-_-/ (the repository base path is intentional). The server fails rather than reusing an occupied port. Set `PORT` if needed; update the Playwright base URL consistently.

```sh
npm run check
npm run build
npm test
```

Playwright tests the 390, 768 and 1440px layouts, treatment selection, studio choice, outbound booking destination, menu, anchors, photo dialog, FAQ, keyboard use, reduced motion and enquiry validation/copying. It never makes a booking or sends a real message. Screenshots/traces are stored in the operating-system temp directory under `studio-ells-qa`, outside the source and build.

## Deployment

The GitHub Actions workflow builds only the public static files into `dist/` and publishes them to GitHub Pages from `main`. Enable Pages with source **GitHub Actions** for `TimOk05/-_-`. Relative asset paths support https://timok05.github.io/-_-/.

## Scope and content

- No frontend framework, runtime JavaScript library, backend, analytics or remote font requests.
- The only npm dependency is the development-only `@playwright/test` package.
- Booking opens https://booksolo.co/studioells/book. The selected treatment/location is a planning aid, not sent to Solo.
- The enquiry builder validates and creates text locally. It never submits or stores data.
- Noindex is deliberately enabled for this preliminary concept. Do not index it as the official business site.
- No reviews, ratings, qualifications, clinical outcomes or available appointments are invented.
- See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md) and [DEMO-HANDOFF.md](DEMO-HANDOFF.md).

## Verified sources (8 December 2026)

Primary source: https://booksolo.co/studioells — fetched directly and checked for the treatment menu, prices, salon names/addresses and booking destination. The booking URL returned HTTP 200. The Instagram profile and direct-message page were unavailable to the research tool; no messages were read or sent. The screenshots supplied by Tim are the visual source.

Before a production launch, obtain approved original photography, confirm final business copy/prices and booking requirements, then review the domain, indexing, canonical URL, sitemap and appropriate structured data.
