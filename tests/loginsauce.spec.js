import {test} from "@playwright/test"
test("login",async({page})=>{

    await page.goto(" https://www.saucedemo.com");
     await page.waitForTimeout(1000);

       // Locate elements and login
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");
     await page.waitForTimeout(1000);

    // Print page title
    const title = await page.title();
    console.log("Page Title:", title);
     await page.waitForTimeout(1000);

     const url = page.url();
    console.log("Page URL:", url);






})