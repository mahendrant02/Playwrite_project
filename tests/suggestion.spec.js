import {test} from "@playwright/test"

// test("uggest",async({page})=>{

// await page.goto("https://www.amazon.in/");
// await page.locator("(//input[@class='nav-input nav-progressive-attribute'])[1]").fill("mobiles");
// await page.locator("//div[contains(@class,'s-suggestion')]").first().waitFor();
// const test=await page.locator("//div[contains(@class,'s-suggestion')]").filter({hasText:"mobiles"}).allTextContents();
// console.log(test);
// })

// test("explicit waits", async ({ page }) => {

  
//   await page.goto("https://www.amazon.in/")
//   await page.getByPlaceholder('Search Amazon.in').fill("shoes")
  

//   let auto = await page.locator("//div[@role='row']");
//   await auto.first().waitFor();
//   const final=await auto.allTextContents()
//   console.log(final);

test("pagebasedWait",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")

let [page1] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('(//button[text()="view more"])[1]').click()
  ]);

  // ! Wait for Loadstate
  await page1.waitForLoadState({ state: "load" });
  console.log(page1.url());

  await page1.locator('//button[text()="Add to cart"]').click();
});


test.only("wait for navigation", async ({ page }) => {

  // ! Wait for Navigation
  await page.goto("https://www.amazon.in");

  await page.locator('//input[@id="twotabsearchtextbox"]').fill("shoes");

  await Promise.all([
    page.waitForNavigation(),
    page.locator('//input[@type="submit"]').click()
  ]);

  console.log("Navigation url:", page.url());
});


