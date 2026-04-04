const { test, expect } = require("@playwright/test");

test("Multiple elements test", async ({ page }) => { 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    // await page.waitForLoadState("networkidle");
    // await page.locator(".card-body a").first().waitFor();
    const firstItem = await page.locator(".card-body a").first().textContent();
    console.log(firstItem);
    const itemList = await page.locator(".card-body a").allTextContents();
    console.log(itemList);
});