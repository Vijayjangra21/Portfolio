import type { APIRoute } from "astro";
import { base } from "../lib/paths";

export const GET: APIRoute = ({ site }) =>
  new Response(
    "User-agent: *\nAllow: /\n" + (site ? "Sitemap: " + new URL(base + "sitemap.xml", site) + "\n" : ""),
    { headers: { "Content-Type": "text/plain" } },
  );
