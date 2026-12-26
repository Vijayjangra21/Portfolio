import type { ImageMetadata } from "astro";
import portfolio from "../assets/portfolio-home.png";

type Project = {
  name: string;
  slug: string;
  category: string;
  published: boolean;
  status: string;
  thumbnail?: ImageMetadata;
  highlight?: string;
  overview?: string;
  problem?: string;
  approach?: string;
  architecture?: string;
  technologies?: string[];
  features?: string[];
  challenges?: string;
  value?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: "Dynamic AI Engineer Portfolio",
    slug: "ai-engineer-portfolio",
    category: "Web development",
    published: true,
    status: "Implemented",
    thumbnail: portfolio,
    highlight:
      "I built this site with Astro and TypeScript, animated the inspection overlay with SVG and CSS, and tested keyboard navigation and layouts with Playwright.",
    overview:
      "A responsive portfolio that brings together my computer vision work, engineering experience and technical writing.",
    problem:
      "Camera setup, model design and deployment are closely connected. A list of skills alone makes it hard to see how they fit together on a production line.",
    approach:
      "The gear inspection illustration introduces a practical example. Visitors can follow a specialty link to the relevant skills or open the career timeline to see where I used them.",
    architecture:
      "Typed profile and project files and Markdown articles feed an Astro build. The build generates static HTML, optimized images and page metadata. Small browser scripts handle navigation, theme selection, filtering and search.",
    features: [
      "Interactive computer vision illustration and specialty links",
      "Expandable career timeline and skill cards",
      "Industrial use cases with approaches, tools and potential benefits",
      "Light and dark themes with reduced-motion support",
    ],
    technologies: ["Astro", "TypeScript", "CSS", "SVG", "Playwright"],
    challenges:
      "The industrial illustration needs to remain legible on small screens. Responsive images, a scalable SVG overlay and a stacked mobile layout keep the camera and gear aligned.",
    value:
      "A single source for each role, project or link makes updates easier and keeps unpublished material out of the public pages.",
    demo: "/#home",
  },
];
export const projectPages = projects.filter((p) => p.published && p.overview);
