const { test, expect } = require("@playwright/test");

test("Child window Example", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const docLink = page.locator("[href*='documents-request']");
    await expect(docLink).toHaveAttribute("class", "blinkingText");
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        docLink.click(),
    ]);
    // switch to child window
    console.log(await newPage.locator(".page-title").textContent());
    // switch back to parent window
    await page.locator("#username").fill("rahulshettyacademy");
});