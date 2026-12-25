# Vijay Jangra • AI & Computer Vision

A static Astro and TypeScript portfolio with nine homepage destinations, standalone project and article pages, and direct email, phone and LinkedIn links. The default build needs no accounts, database, external fonts or API keys.

[View the portfolio](https://vijayjangra21.github.io/Portfolio/)

[Phone](docs/mobile.webp) · [Landscape phone](docs/landscape.webp) · [Tablet](docs/tablet.webp) · [Desktop](docs/desktop.webp) · [4K touchscreen](docs/touchscreen.webp) · [Light theme](docs/light.webp)

[Portfolio and file structure (PDF)](docs/Vijay-Jangra-Portfolio.pdf) · [Project summary and technology stack](docs/portfolio-summary.md) · [File structure](docs/portfolio-summary.md#file-structure) · [Test report](docs/validation.md) · [Artwork and prompt](docs/artwork.md)

## Run locally

Use Node 24 and npm. The development machine used Node 24.24.0 with npm 10.9.4. The Node version is recorded in `.nvmrc`. Run these commands from the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Open the address printed by Astro, usually [http://localhost:4321/](http://localhost:4321/). Keep the terminal running while you browse.

If Astro reports `FailedToLoadModuleSSR` after replacing a component and the file exists at the reported path, press Ctrl+C in the server terminal, run `npm run dev` again and refresh the page. For a background server, use `npm run dev -- stop` instead of Ctrl+C.

| Command | Purpose |
| --- | --- |
| `npm run format` | Format components, content and tests |
| `npm run lint` | Check TypeScript, Astro and embedded browser scripts |
| `npm run check` | Generate content types and run TypeScript and Astro diagnostics |
| `npm test` | Check the public contact information and profile links |
| `npm run build` | Generate the static website and responsive images in `dist/` |
| `npm run preview` | Serve the last production build locally |
| `npm run test:e2e` | Test the built site in Chromium, including axe checks |

Build before starting a production preview. Opening HTML via a file URL bypasses the site's root-relative routing. To view the existing static build without Node, use `python3 -m http.server 4373 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:4373/. This simple server only serves files.

## Edit content

| Location | What to change |
| --- | --- |
| `src/data/profile.ts` | Name, role, location, taglines, introduction, education, jobs, photograph, email, phone, professional platforms, metrics and commercial visibility |
| `src/data/expertise.ts` | Specialty shortcuts, skill cards and their business value |
| `src/data/projects.ts` | Personal project highlights in Experience, detail pages, thumbnails, engineering notes and resource links |
| `src/data/solutions.ts` | Twelve problem and solution descriptions, tools and use cases |
| `src/data/technology.ts` | Research questions, technology categories, logos and hidden names |
| `src/articles/`, `src/data/categories.ts`, `src/content.config.ts` | Markdown drafts, allowed categories and article schema |
| `src/components/` | Navigation, illustration, editorial biography, timeline, diagram, article list and direct contact links |
| `src/layouts/Site.astro`, `src/pages/` | Shared metadata, structure, routes, custom 404, robots and sitemap |
| `src/styles/global.css`, `src/styles/header.css`, `src/styles/hero.css` | Theme variables, type, breakpoints, navigation and hero styling |
| `src/lib/paths.ts`, `astro.config.mjs` | Site origin, repository path and internal links |
| `src/assets/`, `public/` | Build-optimized project images and publicly served files including the VJ mark |
| `tests/`, `playwright.config.ts` | Contact, browser, accessibility and isolated configuration tests |

To add a portrait, place the image in `public/` and set `photo` to its root-relative path in the profile. Everything in `public/` is deployed. The contact section hides empty links.

The contact section opens the visitor’s email app, phone dialer or social profile link. Use public contact details in `email` and `phone`, including the country code. Add full HTTPS URLs in `platforms` using the `href` property. Contact information is visible in both the site and the source code. Commercial links remain hidden while `allowCommercial` is false. There are no pricing or booking components. Keep jobs in reverse chronological order with one current job. Dates are month-precision strings in YYYY-MM format. An unknown end date shows only the start date.

Metrics require a label, a nonempty value and `verified: true`. The separate `showCurrentTenure` option counts calendar months in the current role at build time. The site does not infer a total career length across the unconfirmed BEQ end date. List exact technology names in `hiddenTechnologies` to exclude them from the toolkit.

### Projects

Use a unique lowercase slug, category and a publication flag. A project needs both `published: true` and an `overview` to get a detail page and sitemap entry. Add a short `highlight` to feature it under Experience alongside the education details. The six planned ideas stay off the website and are visible to anyone with repository access. The portfolio entry describes this implementation and uses a real browser capture.

Import local images into the data file from `src/assets/` for automatic image variants. The Project type also supports a problem, approach, architecture, technologies, features, challenges, results, business value, status, GitHub URL, demo URL, case study URL and video with captions. Supply only material cleared for publication.

### Insights

Copy either draft to a new kebab-case Markdown filename in `src/articles/`. Edit the title, description, category, body and optional image for social previews. Include a date in YYYY-MM-DD format and set `published: true` only after review. Future-dated entries become eligible on the next build after the specified date. Never place confidential material in drafts tracked by a public repository.

The listing searches titles, summaries and categories. An article supports fenced code with a language identifier, Markdown images and diagrams with alt text, reading time, related entries in the same category, native sharing and a clipboard fallback. LinkedIn sharing uses the configured site origin. Both included templates are unpublished.

## Publish to GitHub Pages

The [Publish portfolio workflow](https://github.com/Vijayjangra21/Portfolio/actions/workflows/pages.yml) rebuilds and publishes the site whenever a commit lands on `main`. Keep **Settings → Pages → Source** set to **GitHub Actions**. To redeploy the current version without a new commit, open the workflow and select **Run workflow** on `main`.

The [Pages workflow](.github/workflows/pages.yml) uses the [GitHub Pages URL](https://github.com/actions/configure-pages) for the [Astro build](https://docs.astro.build/en/guides/deploy/github/). This supports both a domain root and a repository path such as `/Portfolio/`. The workflow publishes only the generated `dist/` directory. The contact links require no email service, password or API key.

For other static hosts, set `PUBLIC_SITE_URL` to the complete public HTTPS address, run `npm run build` and serve `dist/`. The build omits canonical links and the sitemap when the URL is unset. To run the default local browser tests, leave this variable unset.

## Pending information and follow-up

- A portrait, any additional platform URLs and an optional custom domain.
- The BEQ full-time end month and any university, specialization or graduation details to display.
- Reviewed articles and evidence for any metrics, publications or certifications.

After launch, retest on physical iOS and Android devices, use a screen reader to review the interactive sections and check performance with real hosting and final images. The local tests document their scope in [the validation report](docs/validation.md).
