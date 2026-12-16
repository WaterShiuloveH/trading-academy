import { test, expect } from "@playwright/test";
test("mobile registration and retry", async ({ page, request }) => {
  expect((await request.post("/api/signup", { data: {} })).status()).toBe(400);
  await page.goto("/?utm_source=test&ref_code=NG1");
  for (const width of [320, 359, 360, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(Math.max(width, 360));
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByText("Get started").click();
  const submit = page.getByRole("button");
  await submit.click();
  await expect(page.locator("#signup form").getByRole("alert")).toHaveText([
    "Enter your name.",
    "Enter a valid email address.",
    "Select your country.",
    "Enter your WhatsApp number.",
  ]);
  await page.locator("[name=name]").fill("Example");
  await page.locator("input[type=email]").fill("test@example.org");
  await page.locator("select").selectOption("Nigeria");
  await page.locator("input[type=tel]").fill("08012345678");
  await page.route("**/api/signup", (r) => r.fulfill({ status: 500 }), {
    times: 1,
  });
  await submit.click();
  await expect(page.getByText(/Registration failed/)).toBeVisible();
  expect(await page.evaluate(() => window.dataLayer ?? [])).toEqual([]);
  const sent = page.waitForRequest("**/api/signup");
  await submit.click();
  expect((await sent).postDataJSON()).toMatchObject({
    utm_source: "test",
    ref_code: "NG1",
    whatsapp: "+2348012345678",
  });
  await expect(page.getByText(/Thank you/)).toBeVisible();
  expect(await page.evaluate(() => window.dataLayer)).toEqual([
    { event: "academy_signup" },
  ]);
});
