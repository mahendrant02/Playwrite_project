import {test} from"@playwright/test"

test("fraamework",async({page})=>{

page.goto("http://localhost:8888/index.php")

await page.getByRole('textbox',{name:'User Name'}).fill('admin')
await page.getByRole('textbox',{name:'Password'}) .fill('admin')
await page.getByRole('button',{name:'Login' }).click();})
await page.getByText('Organizations').click();


})
