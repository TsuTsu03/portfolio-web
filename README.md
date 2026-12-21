# Den Jansen Flores — Portfolio

Personal portfolio of Den Jansen Flores, Full-Stack Developer, Agentic AI Developer,
and AI Automation Specialist. A static Astro site with small
progressive-enhancement scripts.

Live: https://denforge.it.com

## Stack

| Concern     | Choice                                                        |
| ----------- | ------------------------------------------------------------- |
| Framework   | Astro 7, static output                                         |
| Interaction | Native HTML (`<details>`), inline SVG, CSS, and vanilla JS       |
| Styling     | Tailwind CSS v4 + CSS custom properties, dark and light themes |
| Content     | Astro Content Collections with a strict Zod schema             |
| Images      | Astro `<Picture>` — AVIF and WebP, responsive `srcset`         |
| Fonts       | Two self-hosted variable faces: Archivo and Instrument Sans    |
| Deployment  | Vercel, static                                                 |

Metadata is set in a system monospace stack, so it costs no extra download.

## Commands

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`build` runs `astro check` first, so a type error fails the build.

```bash
npm run lint
```

```bash
npm test
```

```bash
node scripts/generate-assets.mjs
```

Run this command to redraw the pixel computer, social preview, favicon and touch icons. The source uses an integer grid and the existing Sharp dependency.

## Design system

DenForge opens in dark mode. The header switch saves the chosen theme when browser storage is available. A pixel sky and mountains stay behind every page while the content scrolls. The pause button beside the theme switch stops the twinkling stars, meteors and drifting clouds. The browser saves this choice when storage is available. The sky stays still without JavaScript or when reduced motion is enabled. Card borders use a two-tone checker pattern. The colors, typography and shared controls live in `src/styles/global.css`. Full case studies keep the original product screenshots.

The project gallery renders all web and mobile projects in HTML. JavaScript adds filters and a six-project preview. The mobile shortcut opens the mobile filter. Automation examples have a separate section with direct links to the demos and workflow evidence.

About comes before the gallery. The original color photo appears first. Hover to preview a color pixel portrait or click, tap or use the keyboard to toggle it. Project and demo screenshots keep their original colors in both themes. The computer moves on hover only when the visitor allows motion.

## Content

Projects live in `src/content/work/*.md` and are validated by the schema in
`src/content.config.ts`. The schema is strict and mostly non-optional on purpose:
a missing field fails the build rather than rendering an empty claim.

Two rules the schema enforces:

- A project marked `Deployed` must carry a `liveUrl`.
- A project with `repositoryVisibility: public` must carry a `repositoryUrl`.

`lastVerified` records when the links were last checked by hand. `metaDescription`
is optional per project: when it is missing the summary is trimmed at a word
boundary, so no search snippet is cut mid-word.

Identity facts — name, role, contact details, availability, FAQs — live in
`src/data/site.ts`; capabilities in `src/data/capabilities.ts`; working
principles in `src/data/principles.ts`. They feed the visible copy, the JSON-LD
and `/llms.txt` from one place, so structured data cannot claim something the
page does not show.

`src/data/data.test.ts` guards the one thing that breaks quietly: a capability
citing a project that no longer exists.

### Résumé and insights

`/resume` is the canonical, print-friendly professional profile. It is generated
from the same identity, service and project data as the rest of the site, so it
does not depend on an external document link.

Engineering articles live in `src/content/insights/*.md`. Their strict schema
requires publication dates, topics, keywords and at least one related case study.

## Discoverability

- `sitemap.xml`, generated at build, excluding the 404 page.
- Two indexable service pages for full-stack and agentic AI work in Metro Manila,
  including freelance, contract and full-time search intent.
- A crawlable résumé and an insights index with three source-backed engineering
  articles linked in both directions with the relevant case studies.
- `robots.txt` explicitly allowing AI and answer-engine crawlers.
- `/llms.txt`, generated from the content collection in llms.txt link-list format.
- JSON-LD: `Person`, `WebSite`, `ProfilePage`, `ItemList`, `FAQPage` and
  `ProfessionalService` on the home page;
  `SoftwareApplication` (or `CreativeWork` where there is no live deployment),
  plus `BreadcrumbList`, on each project page.
- `WebPage` data for the résumé, `CollectionPage` and `ItemList` data for the
  insights index, and `Article` data with author, dates and related project
  entities for each engineering note.
- Canonical URLs, Open Graph and Twitter cards on every page.
- A `ProfessionalService` node with an `OfferCatalog` built from `services` in
  `src/data/site.ts`. The same service names and descriptions are visible under
  `#services`, so the structured data does not claim hidden content.
- Machine feeds carry the same data as the page: `/llms.txt`, `/llms-full.txt`
  (now including services and working principles), `/portfolio.json`,
  `/humans.txt`, and `/rss.xml` for engineering article updates.

## Verification

Run npm run lint, npm test, npm run build and npm run qa:seo in order. Check both themes, the mobile menu, project filters, portrait switch, demo links and résumé download in a browser.
