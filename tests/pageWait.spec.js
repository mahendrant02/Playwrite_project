import {test} from "@playwright/test"
test("pagebasedWait",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")

let [page1] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('(//button[text()="view more"])[1]').click()
])

 await page1.waitForLoadState("load");
 
  console.log(page1.url());

  await page1.locator('//button[text()="Add to cart"]').click();
});
