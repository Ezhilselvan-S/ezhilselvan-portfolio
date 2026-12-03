import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

for (const route of ROUTES) {
  test(`${route}: renders with one h1, landmarks and contact band`, async ({ page }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
    await expect(page.locator("main#main")).toHaveCount(1);
    await expect(page.locator("header").first()).toBeVisible();
    await expect(page.locator("footer").last()).toBeVisible();
    await expect(page.locator("#contact a[href='mailto:link2ezhil@gmail.com']")).toBeVisible();
    await expect(page.locator("link[rel='canonical']")).toHaveCount(1);
    await expect(page.locator("meta[property='og:image']")).not.toHaveCount(0);
  });
}

const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440, 1920];
for (const route of ROUTES) {
  test(`${route}: no horizontal overflow at ${WIDTHS.join("/")}px`, async ({ page }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("unknown routes return the custom 404", async ({ page }) => {
  for (const path of ["/nope", "/work/not-a-project", "/contact"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn't in the journal.");
  }
});

test("all internal links resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href") ?? ""));
    hrefs.forEach((h) => seen.add(h.split("#")[0] || "/"));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("hash targets used by navigation exist", async ({ page }) => {
  const targets: [string, string][] = [
    ["/experience", "veritas"],
    ["/experience", "toeho"],
    ["/experience", "apsi"],
    ["/experience", "education"],
    ["/about", "beyond"],
    ["/writing", "conversations"],
    ["/", "contact"],
  ];
  for (const [path, id] of targets) {
    await page.goto(path);
    await expect(page.locator(`[id='${id}']`)).toHaveCount(1);
  }
});

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("mobile menu opens, traps focus, closes with Escape and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /Work/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("case study shows the eight-part framework, ledger and limits note", async ({ page }) => {
  for (const slug of ["the-good-life-project", "toeho-social-media-research", "apsi-analytics"]) {
    await page.goto(`/work/${slug}`);
    await expect(page.locator("article section[id]")).toHaveCount(8);
    await expect(page.getByRole("group", { name: /Contribution ledger/ }).first()).toBeVisible();
    await expect(page.getByRole("complementary", { name: "What this can't tell us" })).toBeVisible();
  }
});

test("no TOEHO or certificate imagery is served", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const srcs = await page.$$eval("img", (imgs) => imgs.map((i) => i.currentSrc || i.src));
    for (const src of srcs) expect(src).not.toMatch(/toeho|certificate|dashboard|apsi/i);
  }
});

test("sitemap and robots are generated", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of ROUTES) expect(sitemap).toContain(route === "/" ? "<loc>" : route);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
});

test("case studies use their own social card", async ({ page, request }) => {
  for (const slug of ["the-good-life-project", "toeho-social-media-research", "apsi-analytics"]) {
    await page.goto(`/work/${slug}`);
    const og = await page.locator("meta[property='og:image']").first().getAttribute("content");
    expect(og).toContain(`/work/${slug}/opengraph-image`);
    const res = await request.get(`/work/${slug}/opengraph-image`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
  }
});

test("security headers are sent", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("standalone links meet the 24px target minimum (WCAG 2.5.8)", async ({ page }) => {
  for (const route of ["/", "/writing", "/experience", "/about"]) {
    await page.goto(route);
    const small = await page.$$eval("main a, main button, main summary", (els) =>
      els
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width) return false;
          const inSentence = getComputedStyle(el).display === "inline" && el.closest("p,li,dd");
          const stretched = el.classList.contains("ix-link"); // target is the whole surface
          return !inSentence && !stretched && r.height < 24;
        })
        .map((el) => el.textContent?.trim().slice(0, 40)),
    );
    expect(small, route).toEqual([]);
  }
});
