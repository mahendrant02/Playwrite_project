import {test} from "@playwright/test"

test("download",async({page})=>{

await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')

await page.locator('//textarea[@id="writeArea"]').fill("my name is mahendr");
const [download]=await Promise.all(

    [page.waitForEvent('download'),
        page.locator('//button[text()="Download"]').click()  
        


])
const file=await download.path();
console.log( file)




})