import {test,expect} from"@playwright/test"
import { log } from "node:console";

test ("page",async({page})=>{             
    await page.goto("https://www.saucedemo.com/")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs")
    await page.getByRole('textbox',{name:'username'}).fill('standard_user');
    await page.getByRole('textbox',{name:'password'}).fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products')).toBeVisible();
    const name=await page.getByText('Products').textContent();
    console.log(name);
    await page.selectOption('.product_sort_container', { index: 2 });
    await page.getByRole('button', { name: 'Add to cart' }).hover
    


    







})