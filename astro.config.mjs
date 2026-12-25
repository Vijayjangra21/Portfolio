import { defineConfig } from "astro/config";
import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env");
const siteUrl = process.env.PUBLIC_SITE_URL?.trim();
const site = siteUrl ? new URL(siteUrl) : undefined;
if (site && (site.protocol !== "https:" || site.username || site.password || site.search || site.hash))
  throw Error("Use a public HTTPS site URL for PUBLIC_SITE_URL");

export default defineConfig({
  site: site?.origin,
  base: site?.pathname || "/",
  cacheDir: "./.astro/cache",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: "github-dark" } },
});
