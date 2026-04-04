const { test, expect } = require("@playwright/test");

test("UI Actions test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("Learning@830$3mK2");
  // dropdown select
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("Teacher");
  // radio button select
  await page.locator(".customradio").first().click();
  await page.locator(".customradio").nth(1).click();
  expect(page.locator(".customradio").nth(1)).toBeChecked();
  await page.getByRole("button", { name: "Okay" }).click();
  await page.locator("#terms").check();
  expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
});
