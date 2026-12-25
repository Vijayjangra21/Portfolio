# Portfolio validation

The site was built locally on 25 December 2026 with Node 24.24.0, npm 11.21.3 and Astro 7.5.2. Browser checks used headless Google Chrome 158.0.8127.36. The standard build has no domain or public articles.

## Automated checks

| Check | Observed result |
| --- | --- |
| Production build | Passed. Generated the homepage, project detail, custom 404, robots file and responsive images |
| ESLint | Passed |
| Astro and TypeScript diagnostics | 30 files checked, zero errors, warnings or hints |
| Contact unit tests | 2 passed |
| Playwright | 30 passed, including 5 axe scans and an isolated configured build |
| Dependency review on 22 December | npm audit reported zero vulnerabilities after package updates |

The browser suite checks both themes at widths of 280, 320, 375, 390, 768, 1024, 1180, 1366, 1440 and 1920 CSS pixels. Chrome touch emulation covers 320 × 568, 667 × 375, 844 × 390, 820 × 1180, 1920 × 1080 and 3840 × 2160. Tests check for horizontal overflow, measure touch targets and exercise the menu, theme switch and timeline. A resize test verifies that the research topic and toolkit category stay selected as the controls change between menus and buttons.

The tests also cover keyboard focus, normal and reduced motion, navigation highlighting, the work highlights in About and Experience, images, specialty links, solutions, the 404 page and direct email, phone and LinkedIn links. No unexpected console errors or uncaught page errors were observed on the tested routes. Browser screenshots were also inspected.

Axe found no violations under its WCAG 2.0 and 2.1 A and AA rule tags for the homepage in both themes at 390 and 1440 pixels and the desktop project page. Automated checks cannot establish full WCAG conformance. Screen readers, physical devices and independent WebKit and Firefox runs remain untested.

An isolated build simulates a GitHub Pages repository at `/Portfolio/` with local browser request interception. It checks navigation, assets, sitemap and canonical URLs, article visibility, filtering, search, syntax highlighting, related articles and sharing links. Contact checks inspect the destinations without sending email, placing calls or visiting LinkedIn. The GitHub deployment workflow was not run.

## Reproduce

Run these commands after installing Node 24. The browser tests target the current content and contact links. Update the corresponding assertions when publishing new work or connecting accounts.

```sh
npm ci
npm run lint
npm run check
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Alternatively, skip the browser installation and run `CHROME_PATH=/usr/bin/google-chrome npm run test:e2e` on Linux with Chrome at that path. The tests target the production preview at port 4372 and start a server if needed.

For comparable lab measurements, start `npm run preview -- --port 4372` and run the following commands in a separate terminal.

```sh
npx lighthouse@13.9.1 http://127.0.0.1:4372/ --chrome-flags="--headless" --output=json --output-path=mobile.json
npx lighthouse@13.9.1 http://127.0.0.1:4372/ --preset=desktop --chrome-flags="--headless" --output=json --output-path=desktop.json
```

## Local Lighthouse measurements from 22 December 2026

The target was above 90 in each requested category. These measurements apply to the local production homepage. Hosting latency, real devices, new content and connected services can change the results.

| Mode | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Cumulative layout shift | Total blocking time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| mobile | 100 | 100 | 100 | 100 | 1.6 s | 0 | 0 ms |
| desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

[Machine-readable summary of the two Lighthouse runs](lighthouse.json)
