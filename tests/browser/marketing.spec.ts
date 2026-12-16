import { test, expect, type Page } from "@playwright/test";
import { marketingPages } from "../../src/content/pages";
import { navigation } from "../../src/content/navigation";

async function openMenu(page: Page, name: string, mobile: boolean) {
  if (mobile) await page.getByRole("button", { name: "Open navigation", exact: true }).click();
  const trigger = page.locator("summary").filter({ hasText: new RegExp(`^${name}$`) });
  await trigger.focus(); await page.keyboard.press("Enter");
  return trigger;
}

test("all new pages and existing service destinations resolve; unknown pages do not", async ({ request }) => {
  for (const path of ["/", "/get-started/", "/graphic-design/", "/website-design/", "/seo/", "/social-media/", "/reputation-management/", ...marketingPages.map(page => `/${page.path}/`)]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(await response.text(), path).toContain('<h1');
  }
  expect((await request.get("/onyx/imaginary-feature/")).status()).toBe(404);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<loc>");
});

test("navigation supports keyboard, Escape focus, mobile access, and product links", async ({ page, isMobile }) => {
  await page.goto("/");
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Turn ideas into");
  const trigger = await openMenu(page, "Products", isMobile);
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: /^Booking/ })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: /^ONYX by Citryn/ })).toHaveAttribute("href", "/onyx/");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger.locator("..")).not.toHaveAttribute("open", "");
  await trigger.press("Enter");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: /^Booking/ }).click();
  await expect(page).toHaveURL(/\/onyx\/booking\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Make room");
  expect(errors).toEqual([]);
});

test("every menu, featured, and footer destination resolves", async ({ request }) => {
  const hrefs = new Set(navigation.flatMap(menu => [...menu.groups.flatMap(group => group.links.map(link => link.href)), menu.featured.href, ...menu.footer.map(link => link.href)]));
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
});

test.describe("menu motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("desktop hover opens, switches panels, survives the confirming click, and closes on leave", async ({ page, isMobile }) => {
    test.skip(isMobile, "Hover intent is a fine-pointer enhancement.");
    await page.goto("/");
    const backdrop = page.locator("[data-menu-backdrop]");
    const products = page.locator("summary").filter({ hasText: /^Products$/ });
    const solutions = page.locator("summary").filter({ hasText: /^Solutions$/ });
    await products.hover();
    await expect(products.locator("..")).toHaveAttribute("open", "");
    await expect(backdrop).toHaveAttribute("data-open", "true");
    await solutions.hover();
    await expect(solutions.locator("..")).toHaveAttribute("open", "");
    await expect(products.locator("..")).not.toHaveAttribute("open", "");
    await solutions.click();
    await expect(solutions.locator("..")).toHaveAttribute("open", "");
    await page.mouse.move(720, 880);
    await expect(solutions.locator("..")).not.toHaveAttribute("open", "");
    await expect(backdrop).toHaveAttribute("data-open", "false");
  });
});

test("app query presets stay local and remain editable without invented prices", async ({ page }) => {
  await page.goto("/onyx/pricing/?apps=sms,pos,ai");
  await expect(page.getByRole("checkbox", { name: /^SMS Marketing/ })).toBeChecked();
  await expect(page.getByRole("checkbox", { name: /^POS & Payments/ })).toBeChecked();
  await expect(page.getByRole("checkbox", { name: /^Booking/ })).not.toBeChecked();
  await page.getByRole("checkbox", { name: /^Booking/ }).check();
  await expect(page.getByRole("link", { name: "Ask about these apps" })).toHaveAttribute("href", /apps=booking,pos,sms/);
  await expect(page.getByText("Pricing to be announced", { exact: true })).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Continue to ONYX signup" })).toHaveCount(0);
});

for (const theme of ["light", "dark"] as const) test(`${theme} layouts have no horizontal overflow and retain accessible content`, async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  for (const [path, label] of [["/", "home"], ["/onyx/booking/", "booking"], ["/get-started/", "qualifier"], ["/services/managed-plans/", "managed"]]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true);
    await page.screenshot({ path: info.outputPath(`${theme}-${label}.png`), fullPage: label !== "home", animations: "disabled" });
  }
});
