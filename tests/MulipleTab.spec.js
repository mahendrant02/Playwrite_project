import {test,expect} from "@playwright/test"
test("multipleTabs",async({page})=>{

    await page.goto("https://www.flipkart.com/search?q=shoes")

   const [page2] = await Promise.all([

    page.waitForEvent('popup'),
    page.locator('a[href*="/p/"]').first().click()
   ]);
await page2.waitForLoadState();
console.log(page2.url());

const [page3]=Promise.all([
    page.waitForEvent('popup'),
    page.getByText( 'a[title="Trendy & Stylish Loafers For Men"]' ).click()


]);

})