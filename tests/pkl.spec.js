import { test, expect } from "@playwright/test";

test("task7", async ({ page }) => {

  await page.goto("https://www.prokabaddi.com/teams");

  const team = await page.locator("//div[@class='card-left']").allTextContents();

  for (let i = 0; i < team.length; i++) {
    console.log(`team name is ${team[i]}`);
  }

});