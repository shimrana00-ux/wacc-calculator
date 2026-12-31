const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
});

test("calculates the default WACC and capital weights", async ({ page }) => {
  await expect(page.locator("#wacc-value")).toHaveText("8.95%");
  await expect(page.locator("#we-value")).toHaveText("80%");
  await expect(page.locator("#wd-value")).toHaveText("20%");
});

test("rejects blank equity input instead of treating it as zero", async ({ page }) => {
  await page.locator("#eq").fill("");
  await expect(page.locator("#wacc-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("valid number");
});

test("rejects zero total capital", async ({ page }) => {
  await page.locator("#eq").fill("0");
  await page.locator("#de").fill("0");
  await expect(page.locator("#wacc-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("greater than zero");
});

test("rejects negative debt value", async ({ page }) => {
  await page.locator("#de").fill("-1");
  await expect(page.locator("#wacc-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("zero or greater");
});

test("rejects a tax rate above 100 percent", async ({ page }) => {
  await page.locator("#tx").fill("101");
  await expect(page.locator("#wacc-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("between 0% and 100%");
});

test("reset restores the default calculation", async ({ page }) => {
  await page.locator("#ce").fill("20");
  await page.getByRole("button", { name: "Reset inputs" }).click();
  await expect(page.locator("#wacc-value")).toHaveText("8.95%");
});

test("insight is rendered as text rather than HTML", async ({ page }) => {
  await page.locator("#ce").fill("5");
  await expect(page.locator("#insight strong")).toHaveCount(0);
});
