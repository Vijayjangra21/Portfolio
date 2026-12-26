# Vijay Jangra · AI and computer vision

[View the portfolio](https://vijayjangra21.github.io/Portfolio/)

A responsive portfolio for my work in industrial inspection, machine vision and edge AI. Astro and TypeScript build a static site with project pages, a career timeline, research topics and technical articles. Email, phone and LinkedIn links work without a backend.

## Run locally

Use Node.js 24 and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the address Astro prints, usually [localhost:4321](http://localhost:4321/). Keep the terminal running while you browse.

## Edit the site

| Location | Contents |
| --- | --- |
| `src/data/profile.ts` | Profile, education, jobs and public contact details |
| `src/data/projects.ts` | Project highlights, case studies and links |
| `src/data/expertise.ts`, `solutions.ts`, `technology.ts` | Skills, use cases, research topics and tools |
| `src/components/`, `src/styles/` | Sections, responsive layouts, themes and animations |
| `src/pages/`, `src/layouts/Site.astro` | Routes, shared layout and metadata |
| `src/assets/`, `public/` | Images optimized by Astro and files served as supplied |
| `src/articles/`, `src/content.config.ts` | Markdown articles and their required fields |
| `tests/` | Contact, browser, accessibility and deployment path checks |

A project needs `published: true` and an overview to get a detail page. Add a highlight to show it under Experience.

Copy `src/articles/engineering-note.md` to start an article. Set a category from `src/data/categories.ts`, a date in YYYY-MM-DD format and `published: true`. The article appears on the first build on or after its date. Unpublished files remain visible in the repository.

## Check and preview

```sh
npm run lint
npm run check
npm test
npm run build
npm run preview
```

For browser tests, run `npx playwright install chromium` once and then `npm run test:e2e` after building. The suite can also use an installed Chrome browser through `CHROME_PATH`. Leave `PUBLIC_SITE_URL` unset for the standard local tests.

## GitHub Pages

Choose **GitHub Actions** under **Settings → Pages → Source**. The [Pages workflow](.github/workflows/pages.yml) builds and publishes `dist/` on pushes to `main`. You can also run it manually from the Actions tab.

The workflow sets `PUBLIC_SITE_URL` from GitHub Pages so links and assets work under `/Portfolio/`. To preview that configuration locally, set the full HTTPS URL in `.env` using `.env.example`, then rebuild and preview.
