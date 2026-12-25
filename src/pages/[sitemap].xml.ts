import type { APIRoute } from "astro";
import { projectPages } from "../data/projects";
import { publishedArticles } from "../lib/articles";
import { sitePath } from "../lib/paths";

export const getStaticPaths = () => (import.meta.env.SITE ? [{ params: { sitemap: "sitemap" } }] : []);
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    "/",
    ...projectPages.map((p) => "/projects/" + p.slug + "/"),
    ...(await publishedArticles()).map((a) => "/insights/" + a.id + "/"),
  ];
  const locations = paths
    .map(
      (path) =>
        "<url><loc>" + new URL(sitePath(path), site).href.replaceAll("&", "&amp;") + "</loc></url>",
    )
    .join("\n");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      locations +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
