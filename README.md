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
| Fonts       | Two self-hosted pixel faces: Jersey 10 and Geist Pixel         |
| Deployment  | Vercel, static                                                 |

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

Run this command after editing `src/assets/brand/computer.svg`. It redraws the pixel computer, social preview, favicon and touch icons, and writes the dither patterns in `src/styles/dither.css`.

## Design system

DenForge opens in dark mode. The header switch saves the chosen theme when browser storage is available. Everything is drawn with four tones and a 4x4 dither pattern. `src/lib/world.ts` paints the night landscape behind every page, and `src/lib/sprites.ts` holds the characters and icons as text grids. The pause button beside the theme switch stops the looping animations. The browser saves this choice when storage is available. The loops stay off without JavaScript or when reduced motion is enabled. The colors, typography and shared controls live in `src/styles/global.css`.

On the home page the computer watches the pointer and reacts to clicks and typing. Play Snake swaps it for a small game; the rules live in `src/lib/snake.ts`. A pixel Den walks along the bottom edge to show how far the page has scrolled. Full case studies keep the original product screenshots.

The work section opens with short recordings of the four flagship apps (`src/components/Systems.astro`, files in `public/demos`). They play only while on screen, and stay still with reduced motion, data saving or paused animations. Each has a wide and a narrow version. Record them again when an app changes its look.

Each flagship case study has a system lab. It runs the central rule of that backend in the browser, and a switch turns the rule off to show what it prevents. The rules are plain functions in `src/lib/labs.ts` with tests beside them, the copy is in `src/data/labs.ts`, and `src/components/Lab.astro` draws them. With reduced motion or paused animations a lab shows its final result at once. Without JavaScript the question and answer stay readable.

The project gallery below groups every web and mobile project as flagship systems or products. Wide screens show a list with one large preview that follows the pointer or the arrow keys. Narrow screens show cards. JavaScript adds filters and holds narrow screens to six projects until the visitor asks for the rest. The mobile shortcut opens the mobile filter. Automation examples have a separate section with direct links to the demos and workflow evidence.

About comes before the gallery. The original color photo appears first. Hover to preview a color pixel portrait or click, tap or use the keyboard to toggle it. Project and demo screenshots keep their original colors in both themes.

## Content

Projects live in `src/content/work/*.md` and are validated by the schema in
`src/content.config.ts`. The schema is strict and mostly non-optional on purpose:
a missing field fails the build rather than rendering an empty claim.

Two rules the schema enforces:

- A project marked `Deployed` must carry a `liveUrl`.
- A project with `repositoryVisibility: public` must carry a `repositoryUrl`.

`title` is always plain English. When the app itself uses another name, `productName` keeps it and the page shows it as the in-app name.

`checks` holds a test count only from a run with a known date. `system` draws the path a request takes, `architecture[].cost` states the trade-off, `incidents` lists what broke on the first real deploy, and `limits` lists what is missing. Check each one against the project's code before publishing it.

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
