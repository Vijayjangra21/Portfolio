import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile, phoneHref, links as platforms } from "../src/data/profile";

const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.text().includes("404")) errors.push(msg.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));

async function accessibility(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      targets: v.nodes.slice(0, 4).map((n) => n.target),
      why: v.nodes[0].failureSummary,
    })),
  ).toEqual([]);
}

for (const width of [280, 320, 375, 390, 768, 1024, 1180, 1366, 1440, 1920]) {
  test("responsive layout and navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 1100 ? 850 : 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveText("Vijay Jangra");
    await expect(page.locator("#navigation a")).toHaveCount(9);
    for (const theme of ["dark", "light"]) {
      if (theme === "light") await page.locator(".theme").click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const issues = await page.evaluate(() => {
        const problems: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(
          "body, section, .card, h1, h2, h3, .btn, .navbar, .hero-links, .specialties, .categories, .topics, .picker, .channels a",
        )) {
          if (el.scrollWidth > el.clientWidth + 1) problems.push(el.tagName + "." + el.className);
        }
        return problems;
      });
      expect(issues).toEqual([]);
    }
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    if (width <= 1100) {
      await page.locator("#menu").click();
      await expect(page.locator("#navigation")).toBeVisible();
      await expect(page.locator("#navigation a").first()).toBeFocused();
    } else {
      await page.locator("#more-button").click();
    }
    await page.locator('#navigation a[href="/#stack"]').click();
    await expect(page.locator("#stack h2")).toBeInViewport();
    await expect(page.locator("#navigation [aria-current]")).toHaveAttribute("href", "/#stack");
    await page.locator(".to-top").click();
    await expect(page.locator("h1")).toBeInViewport();
  });
}
test.describe("touch layouts", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("switching between portrait and landscape preserves selections", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const topic = page.getByRole("combobox", { name: "Research topic" });
    const category = page.getByRole("combobox", { name: "Technology category" });
    await topic.selectOption("Smart Manufacturing");
    await expect(page.locator("#questions p:visible")).toContainText("next step");
    await page.locator(".node circle").nth(2).tap();
    await expect(topic).toHaveValue("Edge Intelligence");
    await expect(page.locator(".topics .picker span")).toHaveText("Edge Intelligence");
    await category.selectOption("Edge Computing");
    await expect(page.locator("#tools ul:visible")).toContainText("Jetson");

    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.locator('.topics [aria-pressed="true"]')).toContainText("Edge Intelligence");
    await expect(page.locator('.categories [aria-pressed="true"]')).toContainText("Edge Computing");
    await page.locator("#stack").getByRole("button", { name: "Industrial Machine Vision" }).tap();
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(category).toHaveValue("Industrial Machine Vision");
    await expect(page.locator("#tools ul:visible")).toContainText("Industrial Cameras");
    await page.locator("#menu").tap();
    await page.setViewportSize({ width: 1366, height: 1024 });
    await expect(page.locator("#menu")).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#more-button")).toBeVisible();
  });

  for (const [width, height] of [
    [320, 568],
    [667, 375],
    [844, 390],
    [820, 1180],
    [1920, 1080],
    [3840, 2160],
  ]) {
    test("touch controls and layout at " + width + " × " + height, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".hero-links")).toBeInViewport({ ratio: 1 });
      const issues = await page.evaluate(() => {
        const problems: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(
          "header button, .btn, .specialties a, .inline-link, .node rect, .topics button, .categories button, select, .channels a",
        )) {
          const rect = el.getBoundingClientRect();
          if (rect.width && (rect.height < 44 || rect.width < 44))
            problems.push(el.outerHTML.slice(0, 90));
        }
        if (document.documentElement.scrollWidth > innerWidth) problems.push("horizontal overflow");
        if (innerWidth >= 1920) {
          const hero = document.querySelector(".hero-main")!;
          if (hero.clientWidth < innerWidth * 0.65) problems.push("narrow hero");
          if (parseFloat(getComputedStyle(document.body).fontSize) < 18) problems.push("small type");
        }
        return problems;
      });
      expect(issues).toEqual([]);
      await page.locator(".theme").tap();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      if (width <= 1100) await page.locator("#menu").tap();
      await page.locator('#navigation a[href="/#experience"]').tap();
      await expect(page.locator("#experience h2")).toBeInViewport();
      await expect(page.locator("#navigation [aria-current]")).toHaveAttribute("href", "/#experience");
      await page.locator(".timeline summary").nth(1).tap();
      await expect(page.locator(".timeline details").nth(1)).toHaveAttribute("open", "");
    });
  }
});
test("all visible destinations, images and profile privacy", async ({ page, request }) => {
  for (const path of ["/", "/projects/ai-engineer-portfolio/", "/404.html"]) {
    await page.goto(path);
    const links = await page
      .locator("a")
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")!));
    const home = await (await request.get("/")).text();
    for (const href of new Set(links)) {
      expect(href && href !== "#").toBeTruthy();
      if (
        href === "mailto:" + profile.email ||
        href === phoneHref ||
        platforms.some((link) => link.href === href)
      )
        continue;
      const url = new URL(href, page.url());
      expect(url.origin).toBe(new URL(page.url()).origin);
      if (url.pathname === "/" && url.hash)
        expect(home.includes('id="' + url.hash.slice(1) + '"'), href).toBeTruthy();
      else expect((await request.get(url.href)).ok(), href).toBeTruthy();
    }
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    const raw = await page.content();
    expect(raw).not.toMatch(
      /Engineering note template|Technical guide template|AI Video Analytics Platform|RESEND_API_KEY|TURNSTILE_SECRET/,
    );
  }
});
test("work highlights in About and Experience, detail and return", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#projects, a[href$="#projects"]')).toHaveCount(0);
  await expect(page.locator("#about")).toContainText("gear inspection");
  await page.getByRole("link", { name: "Explore My Work" }).click();
  await expect(page.locator("#experience h2")).toBeInViewport();
  await expect(page.locator("#experience")).toContainText("Astro and TypeScript");
  await page.locator("#experience").getByRole("link", { name: "Dynamic AI Engineer Portfolio" }).click();
  await expect(page.locator("h1")).toHaveText("Dynamic AI Engineer Portfolio");
  await expect(page.getByRole("heading", { name: "System architecture" })).toBeVisible();
  await page.getByRole("link", { name: "Back to experience" }).click();
  await expect(page.locator("#experience h2")).toBeInViewport();
});
test("keyboard and interactive sections", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.locator("#more-button").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("#secondary a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#more-button")).toBeFocused();
  await page.locator(".specialties a").nth(1).click();
  await expect(page.locator("#skill-edge")).toHaveAttribute("open", "");
  await page.locator(".timeline summary").nth(1).press("Enter");
  await expect(page.locator(".timeline details").nth(1).locator("ul")).toBeVisible();
  await expect(page.locator(".solutions details")).toHaveCount(12);
  await page.locator(".solutions summary").first().click();
  await expect(page.locator(".solution:visible")).toContainText("Potential benefit");
  await page.locator(".topics button").nth(1).click();
  await expect(page.locator("#questions")).toContainText("next step");
  await page.locator(".node circle").nth(2).click();
  await expect(page.locator("#questions p:visible")).toContainText("connectivity");
  await page.locator(".categories button").nth(3).click();
  await expect(page.locator("#tools ul:visible")).toContainText("Jetson");
  expect(await page.locator(".scan").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
});
test("direct contact links and unpublished content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Download Resume")).toHaveCount(0);
  await page.locator(".connect").click();
  await expect(page.locator("#contact h2")).toBeInViewport();
  const contact = page.locator("#contact");
  await expect(contact.locator("form")).toHaveCount(0);
  await expect(contact.locator("a")).toHaveCount(2 + platforms.length);
  await expect(contact.getByRole("link", { name: /Email/ })).toHaveAttribute(
    "href",
    "mailto:" + profile.email,
  );
  await expect(contact.getByRole("link", { name: /Phone/ })).toHaveAttribute("href", phoneHref);
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/vijayjangra-ai/",
  );
  await expect(page.locator("#insights")).toContainText("No articles published yet");
});
test("custom error page", async ({ page }) => {
  const response = await page.goto("/missing-test/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
  await page.getByText("Back home").click();
  await expect(page.locator("h1")).toHaveText("Vijay Jangra");
});
for (const width of [390, 1440]) {
  for (const theme of ["dark", "light"]) {
    test("axe " + theme + " at " + width, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      if (theme === "light") await page.locator(".theme").click();
      await accessibility(page);
    });
  }
}
test("project detail accessibility", async ({ page }) => {
  await page.goto("/projects/ai-engineer-portfolio/");
  await accessibility(page);
});

test("default motion and mobile keyboard navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".scan")).toHaveCSS("animation-name", "scan");
  await page.locator("#menu").press("Enter");
  await expect(page.locator("#navigation a").first()).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("#about h2")).toBeInViewport();
  await expect(page.locator("#navigation")).toBeHidden();
});

test("all section destinations update the active navigation item", async ({ page }) => {
  await page.goto("/");
  for (const id of [
    "about",
    "expertise",
    "experience",
    "solutions",
    "research",
    "stack",
    "insights",
    "contact",
    "home",
  ]) {
    const link = page.locator('#navigation a[href="/#' + id + '"]');
    if (!(await link.isVisible())) await page.locator("#more-button").click();
    await link.click();
    await expect(page.locator("#" + id + " :is(h1,h2)").first()).toBeInViewport();
    await expect(link).toHaveAttribute("aria-current", "location");
  }
});
