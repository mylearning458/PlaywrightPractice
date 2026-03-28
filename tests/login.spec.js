import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.getByRole("link", { name: "Form Authentication" }).click();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("tomsmith");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("SuperSecretPassword!");
  await page.getByRole("button", { name: " Login" }).click();
  await page.getByRole("heading", { name: "Secure Area", exact: false }).click();
  await page.getByRole("heading", { name: "Welcome to the Secure Area." }).click();
  await page.getByRole("link", { name: "Logout" }).click();
});
