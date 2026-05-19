import {test} from "@playwright/test"
// test ("dropdown",async({page})=>{

// await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
// await page.locator('//select[@id="select3"]').click();
// await page.locator('//select[@id="select3"]').selectOption("India");

// await page.locator('//select[@id="select3"]').selectOption({value:"United States Of America"});
// await page.locator('//select[@id="select3"]').selectOption({index:4});
// });

// test ("Multidropdown",async({page})=>{

// await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
// await page.locator('//select[@id="select3"]').selectOption({index:4},{index:2},{index:3});
// });

test("customDrpdwn",async({page})=>{

   
  await page.goto("https://www.amazon.in/ref=cs_503_link/");
  await page.fill('#twotabsearchtextbox', 'shoes');
  await page.keyboard.press('Enter');

    await page.locator('//span[@id="a-autoid-0-announce"]');

     const options=await page.locator('//a[@class="a-dropdown-link"]').click();
     const count=await options.count();
      
     for (let i=0;i<count;i++){

        await options.nth(i).textContent();
        if (text&&text.includes("Best Seller")){

            await options.nth(i).click();

        }


     }





})