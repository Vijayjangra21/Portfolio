import { test, expect } from "@playwright/test";
import { cpSync, readFileSync, writeFileSync, symlinkSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

// Use a separate, disposable build with local browser routing. Nothing is published or sent.
test("GitHub Pages repository path, articles and direct contact links", async ({ page }) => {
  test.setTimeout(60000);
  const root = mkdtempSync(join(tmpdir(), "portfolio-fixture-"));
  try {
    for (const source of ["package.json", "astro.config.mjs", "src", "tsconfig.json", "public"]) {
      cpSync(source, join(root, source), { recursive: true });
    }
    symlinkSync(resolve("node_modules"), join(root, "node_modules"), "junction");
    const projects = join(root, "src/data/projects.ts");
    writeFileSync(
      projects,
      readFileSync(projects, "utf8").replace(
        "export const projects: Project[] = [",
        '$&{ name: "Test dashboard", slug: "test-dashboard", category: "Dashboards", published: true },',
      ),
    );
    for (const slug of ["one", "two", "three"]) {
      writeFileSync(
        join(root, "src/articles/" + slug + ".md"),
        [
          "---",
          "title: Test fixture " + slug,
          "description: Test data only",
          "category: " + (slug === "three" ? "Edge AI" : "Computer Vision"),
          "published: true",
          "date: 2020-01-01",
          "---",
          "## Fixture",
          "",
          "```python",
          "print(1)",
          "```",
        ].join("\n"),
      );
    }
    execFileSync(process.execPath, [resolve("node_modules/astro/bin/astro.mjs"), "build"], {
      cwd: root,
      env: {
        ...process.env,
        PUBLIC_SITE_URL: "https://fixture.invalid/Portfolio",
      },
    });
    const dist = join(root, "dist");
    const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
    expect(sitemap).toContain("https://fixture.invalid/Portfolio/projects/ai-engineer-portfolio/");
    expect(sitemap).toContain("https://fixture.invalid/Portfolio/insights/one/");
    expect(sitemap).not.toMatch(/technical-guide|engineering-note|test-dashboard/);
    expect(readFileSync(join(dist, "robots.txt"), "utf8")).toContain(
      "https://fixture.invalid/Portfolio/sitemap.xml",
    );
    const outsideBase: string[] = [];
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== "fixture.invalid" || !url.pathname.startsWith("/Portfolio/")) {
        outsideBase.push(url.href);
        return route.abort();
      }
      const path = url.pathname.slice("/Portfolio/".length);
      return route.fulfill({
        path: join(dist, url.pathname.endsWith("/") ? path + "index.html" : path),
      });
    });
    await page.goto("https://fixture.invalid/Portfolio/");
    await expect(page.locator("#contact a[href^='mailto:']")).toHaveCount(1);
    await expect(page.locator("#contact a[href^='tel:']")).toHaveCount(1);
    await expect(page.locator("#contact a[href*='linkedin.com/in/']")).toHaveCount(1);
    await expect(page.locator("#experience a")).toHaveAttribute(
      "href",
      "/Portfolio/projects/ai-engineer-portfolio/",
    );
    await page.locator("#experience a").click();
    await expect(page.locator("h1")).toHaveText("Dynamic AI Engineer Portfolio");
    await expect(page.locator("#navigation [aria-current]")).toHaveAttribute(
      "href",
      "/Portfolio/#experience",
    );
    await page.getByText("Back to experience").click();
    await expect(page.getByText("Test dashboard")).toHaveCount(0);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://fixture.invalid/Portfolio/",
    );
    await page.locator("#insights select").selectOption("Computer Vision");
    await expect(page.locator(".results a:visible")).toHaveCount(2);
    await page.locator("#query").fill("three");
    await expect(page.locator("#no-matches")).toBeVisible();
    await page.locator("#query").fill("one");
    await page.locator(".results a:visible").click();
    await expect(page.locator(".prose pre code")).toContainText("print");
    await expect(page.locator("aside a")).toHaveCount(1);
    await expect(page.locator('a[href*="linkedin.com/sharing"]')).toHaveCount(1);
    await page.getByText("All insights").click();
    await expect(page.locator("#insights h2")).toBeInViewport();
    expect(outsideBase).toEqual([]);
    expect(errors).toEqual([]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
