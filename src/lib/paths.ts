// Astro includes the trailing slash because trailingSlash is set to "always".
export const base = import.meta.env.BASE_URL;

export function sitePath(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? base + path.slice(1) : path;
}
