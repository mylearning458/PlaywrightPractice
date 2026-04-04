const { test, expect } = require("@playwright/test");

test.only("e2e-automation", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("girish@demo.com");
    await page.locator("#userPassword").fill("Giri@123");
    await page.locator("#login").click();
    await page.waitForTimeout(3000);
    await page.waitForLoadState("networkidle");
    const firstProduct = await page.locator(".card-body b").first().textContent();
    const prodName = await page.locator(".card-body b").allTextContents();
    //console.log(prodName);
    const expectedProduct = "ZARA COAT 3";
    const products = page.locator(".card-body");
    const count = await products.count();
    for (let i = 0; i < count; i++){
        if (await products.nth(i).locator("b").textContent() === expectedProduct) {
            console.log("product found", products.nth(i).locator("b").textContent());
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.pause();
});