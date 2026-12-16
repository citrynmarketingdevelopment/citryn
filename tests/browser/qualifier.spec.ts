import { test, expect, type Page } from "@playwright/test";

async function qualify(page: Page, budget: string, custom = false) {
  await page.goto("/get-started/");
  await page.getByRole("checkbox", { name: custom ? "A website" : "SMS campaigns & replies", exact: true }).check();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("radio", { name: /^Citryn We want/ }).check();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("checkbox", { name: "Not sure yet", exact: true }).uncheck();
  await page.getByLabel("Monthly budget (USD)").fill(budget);
  await page.getByRole("button", { name: "See my recommendation" }).click();
}
test("$1,200 qualifies and answers survive edits; recommendations allow override", async ({ page }) => {
  await qualify(page, "1200");
  await expect(page.getByRole("heading", { name: "A Citryn-managed plan looks like a good fit." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore ONYX instead" })).toBeVisible();
  await page.getByRole("button", { name: "Review my answers" }).click();
  await expect(page.getByRole("checkbox", { name: "SMS campaigns & replies" })).toBeChecked();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("radio", { name: /^Citryn We want/ })).toBeChecked();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByLabel("Monthly budget (USD)")).toHaveValue("1200");
  await page.getByLabel("Monthly budget (USD)").fill("1199");
  await page.getByRole("button", { name: "See my recommendation" }).click();
  await expect(page.getByRole("heading", { name: "Let’s discuss what is practical." })).toBeVisible();
});
test("custom requests are never sold software as a replacement; unconfigured delivery is honest", async ({ page }) => {
  await qualify(page, "500", true);
  await expect(page.getByRole("heading", { name: "Your goals call for custom work." })).toBeVisible();
  await page.getByRole("button", { name: "Request a consultation", exact: true }).click();
  await expect(page.getByRole("link", { name: "Contact Citryn", exact: true })).toHaveAttribute("href", "https://citryn.com/contact-us/");
  await expect(page.getByRole("button", { name: "Send consultation request" })).toHaveCount(0);
  await expect(page.getByLabel("Email", { exact: true })).toHaveCount(0);
});
test("recommendations require no contact details and analytics omit budgets and personal data", async ({ page }) => {
  await page.addInitScript(() => { (window as unknown as { events: unknown[] }).events = []; window.addEventListener("citryn:analytics", event => { (window as unknown as { events: unknown[] }).events.push((event as CustomEvent).detail); }); });
  await qualify(page, "1250");
  const events = await page.evaluate(() => (window as unknown as { events: Record<string, unknown>[] }).events);
  expect(events.some(event => event.event === "fit_recommended")).toBe(true);
  for (const event of events) expect(Object.keys(event).every(key => ["event", "path", "recommendation"].includes(key))).toBe(true);
  expect(JSON.stringify(events)).not.toContain("1250");
});
test("failed request retains data and retry key; accepted means request received, not booked", async ({ page }) => {
  const bodies: { requestId: string; contact: { email: string }; qualification: unknown }[] = [];
  await page.route("**/api/consultation", async route => {
    const data = route.request().postDataJSON(); bodies.push(data);
    await route.fulfill({ status: bodies.length === 1 ? 502 : 200, contentType: "application/json", body: JSON.stringify(bodies.length === 1 ? { error: "We could not confirm receipt. Retry this request." } : { accepted: true, requestId: data.requestId }) });
  });
  await page.goto("http://127.0.0.1:3219/get-started/?intent=consultation&interest=onyx&apps=sms");
  await page.getByLabel("Your name", { exact: true }).fill("Test Person");
  await page.getByLabel("Email", { exact: true }).fill("person@example.test");
  await page.getByLabel("Business name", { exact: true }).fill("Synthetic Test Business");
  await page.getByRole("button", { name: "Send consultation request" }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText("could not confirm");
  await expect(page.getByLabel("Email", { exact: true })).toHaveValue("person@example.test");
  await page.getByRole("button", { name: "Retry request" }).click();
  await expect(page.getByRole("status")).toContainText("An appointment has not been booked");
  expect(bodies).toHaveLength(2); expect(bodies[0].requestId).toBe(bodies[1].requestId);
  expect(bodies[0].qualification).toEqual(bodies[1].qualification);
  await expect(page.getByRole("button", { name: "Send consultation request" })).toHaveCount(0);
});
test("consultation endpoint rejects foreign origins and malformed data before delivery", async ({ request }) => {
  const url = "http://127.0.0.1:3219/api/consultation";
  expect((await request.post(url, { headers: { Origin: "https://unrelated.example" }, data: {} })).status()).toBe(403);
  expect((await request.post(url, { headers: { Origin: "http://127.0.0.1:3219" }, data: {} })).status()).toBe(422);
  expect((await request.post("/api/consultation", { headers: { Origin: "http://127.0.0.1:3218" }, data: {} })).status()).toBe(503);
});
