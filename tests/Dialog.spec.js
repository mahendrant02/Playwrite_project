import {test,expect} from "@playwright/test"
test("dialog",async({page})=>{
await page.goto("https://demo.automationtesting.in/Alerts.html")

await page.getByRole("link",{name:"Alert with OK",exact:true}).click();
await page.getByRole("button",{name:"click the button to display an  alert box:"}).click()


}) 
