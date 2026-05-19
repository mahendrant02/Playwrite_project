import {expect, test} from "@playwright/test"
test("checkbox",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0");
let a=await page.locator('//input[@id="domain_b"]')
await a.check();
let b=await page.locator('//input[@id="domain_c"]')
await a.check();
await expect(a).toBeChecked();




})