import {test} from "@playwright/test"

test("getby",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");
 await page.locator("//a[contains(text(),'Books')]").click();
    await page.getByRole("link",{name:"Fahrenheit 451 by Ray Bradbury"}).click();
    await page.getByRole("button",{name:"Add to cart"}).click();







})