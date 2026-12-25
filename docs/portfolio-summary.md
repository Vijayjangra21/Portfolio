# Vijay Jangra | AI and computer vision portfolio

I built a responsive portfolio to show how I take an industrial inspection problem from camera setup to an AI model running on the factory floor. The opening illustration shows a robotic camera inspecting a machined gear. It introduces the engineering decisions behind my work, from choosing lighting that makes defects visible to optimizing detection and segmentation models for NVIDIA Jetson.

## What visitors can explore

- An expandable career timeline covering my work at INGSOL and BEQ Imaging Solutions, plus a case study on building this portfolio.
- Twelve industrial AI use cases, each explaining the problem, approach, tools and potential benefit.
- An interactive diagram with nine research questions and a toolkit grouped by engineering discipline.
- Direct email, phone and LinkedIn links. Visitors can use their own email or phone app without submitting personal details to the site.

## How I built the website

| Area | Technology and purpose |
| --- | --- |
| Architecture | Astro 7.5 and TypeScript 5.9 generate static HTML from reusable components and typed data. Node.js 24 and npm run the build. |
| Layout | CSS Grid, Flexbox, fluid type and media queries adapt the layout from phones to large touchscreens. |
| Interaction | Browser JavaScript handles navigation, topic selection and theme switching. Local storage remembers the visitor’s theme. |
| Visuals | SVG and CSS animate the inspection overlay. Astro and Sharp generate responsive WebP images. Lucide and Simple Icons supply icons, with Inter and Space Grotesk served locally. |
| Content | TypeScript files hold profile, experience and project data. Astro content collections support Markdown articles with search and category filters. |
| Search and sharing | The production build generates canonical links, a sitemap, Open Graph metadata and JSON-LD structured data. |
| Quality | Node.js tests check contact links. Playwright and axe-core check browser behavior and accessibility. Astro Check, ESLint and Prettier support code quality. |
| Publishing | The GitHub Actions workflow builds the static site for GitHub Pages under `/Portfolio/`. The site requires no backend or database. |

## Engineering tools featured

My computer vision work uses Python, PyTorch, YOLO and OpenCV for image processing, detection, tracking and segmentation. I work with industrial cameras, optics and lighting for image acquisition, then use ONNX, TensorRT and CUDA to prepare models for edge devices such as NVIDIA Jetson. The website illustrates this process with an animation. It performs no live AI inference.

## Validation

The local production build passed 30 Playwright tests and two contact tests. Browser checks covered both themes, keyboard navigation, reduced motion and emulated touchscreens up to 3840 × 2160. See the [validation report](validation.md) for test conditions and limitations.
