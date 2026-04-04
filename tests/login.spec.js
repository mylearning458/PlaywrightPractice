const { test , expect} = require('@playwright/test');

test('Login test', async ({page}) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await expect(page).toHaveTitle("The Internet");
  await page.locator("//a[text()='Form Authentication']").click();
  await page.getByLabel("Username").fill("tomsmith");
  await page.getByLabel("Password").fill("SuperSecretPassword!");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("heading", { name: "Secure Area", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Logout" }).click();
});

test("Invalid Login test", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator("//a[text()='Form Authentication']").click();
  await page.getByLabel("Username").fill("tomsmith");
  await page.getByLabel("Password").fill("wrongpassword");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("#flash-messages")).toContainText("Your password is invalid!");
});