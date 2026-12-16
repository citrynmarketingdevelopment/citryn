import { test, expect } from "@playwright/test";

test("homepage centers the hero actions and keeps the goal section", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("#top");
  const primary = hero.getByRole("link", { name: "Work with Citryn" });
  const secondary = hero.getByRole("link", { name: "Explore ONYX" });
  await expect(primary).toHaveAttribute("href", "/get-started/?intent=consultation");
  await expect(secondary).toHaveAttribute("href", "/onyx/");
  await expect(primary).toHaveAccessibleDescription("Managed by our team");
  await expect(secondary).toHaveAccessibleDescription("Software for yours");
  await expect(hero.getByRole("link")).toHaveCount(2);
  await expect(page.getByText("Start with your goal", { exact: true })).toHaveCount(1);
  await expect(page.locator("#solutions-title")).toHaveText("What would you liketo move forward?");
  const order = await page.locator("#services,#work,#approach,#onyx-showcase,section:has(> #solutions-title),#questions,#contact").evaluateAll(nodes => nodes.map(node => node.id || "solutions"));
  expect(order).toEqual(["services", "work", "approach", "onyx-showcase", "solutions", "questions", "contact"]);
  await expect(page.getByRole("region", { name: "Citryn services", exact: true })).toBeAttached();
  const heading = await hero.getByRole("heading", { level: 1 }).boundingBox();
  const first = await primary.boundingBox();
  const second = await secondary.boundingBox();
  expect(heading && first && second).toBeTruthy();
  const viewport = page.viewportSize()!;
  expect(Math.abs(heading!.x + heading!.width / 2 - viewport.width / 2)).toBeLessThan(1);
  expect(Math.abs((first!.x + second!.x + second!.width) / 2 - viewport.width / 2)).toBeLessThan(1);
  expect(first!.y).toBeGreaterThan(heading!.y + heading!.height);
  expect(first!.y + first!.height / 2).toEqual(second!.y + second!.height / 2);
  if (isMobile) {
    await page.setViewportSize({ width: 320, height: 740 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("one progressive blur follows every page and clears for the footer and keyboard", async ({ page }) => {
  for (const path of ["/", "/graphic-design/", "/website-design/", "/onyx/booking/", "/services/managed-plans/", "/get-started/"]) {
    await page.goto(path);
    const blur = page.locator("[data-viewport-blur]");
    await expect(blur).toHaveCount(1);
    await expect(blur).toHaveAttribute("data-visible", "true");
    await expect(blur).toHaveCSS("opacity", "1");
    await expect(blur).toHaveCSS("pointer-events", "none");
    await expect(blur.locator("div")).toHaveCount(8);
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect(blur).toHaveAttribute("data-visible", "false");
    await expect(blur).toHaveCSS("opacity", "0");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(blur).toHaveAttribute("data-visible", "true");
    await page.keyboard.press("Tab");
    await expect(blur).toHaveCSS("opacity", "0");
  }
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
  await expect(page.locator("[data-viewport-blur]")).toHaveCSS("display", "none");
  await session.detach();
});

test.describe("Forge motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("headline rotates and the restored services loop pauses on hover", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop loop only; mobile keeps the native swipe track.");
    await page.goto("/");
    await expect(page.locator("#hero-heading span").filter({ hasText: /^better websites\.$/ }).last()).toHaveCSS("opacity", "1", { timeout: 8000 });
    const track = page.locator("#service-track");
    await track.scrollIntoViewIfNeeded();
    await page.mouse.move(5, 5);
    await expect(track).toHaveAttribute("data-looping", "true");
    const start = await track.evaluate(element => element.scrollLeft);
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBeGreaterThan(start + 4);
    await track.hover({ position: { x: 100, y: 100 } });
    const held = await track.evaluate(element => element.scrollLeft);
    // Allow more than one animation frame to prove the automatic drift is suspended.
    await page.waitForTimeout(250);
    expect(await track.evaluate(element => element.scrollLeft)).toBeCloseTo(held, 0);
    await page.mouse.move(5, 5);
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBeGreaterThan(held + 4);
    await page.getByRole("button", { name: "Pause motion", exact: true }).click();
    await expect(page.getByRole("button", { name: "Resume motion", exact: true })).toBeVisible();
  });

  test("new product pages share tactile previews and link emphasis", async ({ page, isMobile }) => {
    test.skip(isMobile, "Pointer lighting intentionally does not run on touch.");
    await page.goto("/onyx/booking/");
    const preview = page.locator("figure > div").first();
    await preview.scrollIntoViewIfNeeded();
    await preview.hover({ position: { x: 40, y: 50 } });
    await expect(preview).toHaveAttribute("data-pointer-active", "true");
    // Decorative media never become extra controls or contain interactive children.
    await expect(preview.locator("a,button,input,[tabindex]")).toHaveCount(0);
    await page.goto("/solutions/");
    const link = page.locator("section:has(> #solutions-title) a").first();
    await link.hover();
    await expect.poll(() => link.evaluate(element => getComputedStyle(element, "::after").transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
  });
});
