import {test} from "@playwright/test"
import { log } from "node:console";
test ('invalid',async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/login");
    await page.waitForTimeout(1000);

    await page.fill("#username","mahi");

    await page.fill("#password","mahin");
    await page.click("button.radius");
    await page.waitForTimeout(1000);

   const error= await page.textContent("#flash-messages");
    console.log(error);
})