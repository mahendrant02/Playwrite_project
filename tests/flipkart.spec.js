import { test } from "@playwright/test";

test.only("first 3 products", async ({ page }) => {

  await page.goto("https://www.flipkart.com/");

  await page.keyboard.press("Escape");

  await page.locator("(//input[@type='text'])[1]").fill("Samsung");

  await page.locator("//button[@type='submit']").click();

  for (let i = 0; i < 3; i++) {
    const productNames = await page.locator("//div[contains(@class,'_4rR01T') or contains(@class,'KzDlHZ')]").nth(i).textContent();
    console.log(productNames);
  }

})