import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

/** Portfolio 2.0: content corrections, interaction system and navigation aids. */

test("hero kicker is the personality-led eyebrow", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("section[aria-labelledby='hero-name']");
  await expect(hero).toContainText("Curious by nature");
  await expect(hero).toContainText("Disciplined in practice");
  await expect(hero).toContainText("Always learning");
  await expect(page.locator("body")).not.toContainText(/A working journal · Chennai/i);
});

test("School Pupil Leader shows the confirmed school name and unchanged facts", async ({ page }) => {
  for (const path of ["/", "/experience"]) {
    await page.goto(path);
    const row = page.locator("article", { hasText: "School Pupil Leader" });
    await expect(row).toContainText("Stansford International Higher Secondary School, Puducherry");
    await expect(row).toContainText("Elected with 738 votes · Grade 12");
    await expect(row).toContainText("2024");
  }
});

test("About shows both portraits with alt text, original first", async ({ page }) => {
  await page.goto("/about");
  const imgs = page.locator("figure img");
  await expect(imgs).toHaveCount(2);
  await expect(imgs.nth(0)).toHaveAttribute("alt", /navy suit, outdoors in the evening/);
  await expect(imgs.nth(1)).toHaveAttribute("alt", /another angle/);
  for (const i of [0, 1]) {
    const ok = await imgs.nth(i).evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(ok).toBe(true);
  }
});

test("no phone number is rendered anywhere", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const html = await page.content();
    expect(html).not.toMatch(/tel:/i);
    expect(await page.locator("body").innerText()).not.toMatch(/(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/);
  }
});

test("interactive rows: whole surface is one link, keyboard focus lifts it", async ({ page }) => {
  await page.goto("/work");
  const row = page.locator("li.ix").first();
  await expect(row.locator("a")).toHaveCount(1);
  // Clicking anywhere on the row (here: the summary text) navigates.
  // (mouse click at coordinates: Playwright's own click refuses targets covered by the overlay, by design)
  const p = await row.locator("p").last().boundingBox();
  await page.mouse.click(p!.x + 20, p!.y + p!.height / 2);
  await expect(page).toHaveURL(/\/work\/the-good-life-project$/);

  await page.goto("/work");
  await row.locator("a").focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  const transform = await row.evaluate((el) => getComputedStyle(el).transform);
  expect(transform).not.toBe("none");
});

test("essay cards are fully clickable but keep one accessible link", async ({ page }) => {
  await page.goto("/writing");
  const card = page.locator("article.ix").first();
  await card.scrollIntoViewIfNeeded();
  await expect(card.getByRole("link")).toHaveCount(1);
  const box = await card.boundingBox();
  const link = card.getByRole("link");
  const href = await link.getAttribute("href");
  expect(href).toMatch(/^https:\/\//);
  // The stretched link covers the card: the element at the card's centre is inside the card.
  const inside = await page.evaluate(
    ({ x, y }) => {
      const el = document.elementFromPoint(x, y);
      return !!el?.closest("article.ix");
    },
    { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 },
  );
  expect(inside).toBe(true);
});

test("case study: mobile contents bar sticks and names the current section", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/work/the-good-life-project");
  await page.locator("#methods").scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 200);
  const bar = page.locator("details summary").first();
  await expect(bar).toBeInViewport();
  await expect(bar).toContainText(/\d\d \/ 08/);
  await bar.click();
  await page.locator("details nav a", { hasText: "Key takeaways" }).click();
  await expect(page).toHaveURL(/#takeaways$/);
  await expect(page.locator("details").first()).not.toHaveAttribute("open", "");
});

test("case study: desktop rail marks the active section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/work/apsi-analytics#findings");
  await expect(page.locator("nav[aria-label='On this page'] a[aria-current='location']").last()).toBeVisible();
});

test("every page ends with a next step", async ({ page }) => {
  for (const path of ["/work", "/experience", "/writing", "/about"]) {
    await page.goto(path);
    await expect(page.getByRole("navigation", { name: "Continue" })).toBeVisible();
  }
  await page.goto("/nope");
  await expect(page.getByRole("heading", { name: "Or start with an entry" })).toBeVisible();
});

test("copy email gives visible and announced feedback", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const btn = page.getByRole("button", { name: /Copy email/ });
  await btn.click();
  await expect(page.getByRole("button", { name: /Copied/ })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText(/copied/i);
});
