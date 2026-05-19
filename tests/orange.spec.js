import { test, expect } from '@playwright/test';

// test('OrangeHRM Task', async ({ page }) => {

//   await page.goto('https://opensource-demo.orangehrmlive.com');

//   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click();

//   await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

//   await page.getByRole('link', { name: 'Admin' }).click();

//   await page.locator('(//div[@class="oxd-select-text"])[1]').click();
//   await page.getByText('Admin').nth(1).click();

//   await page.locator('.oxd-userdropdown-name').click();
//   await page.getByText('Logout').click();

//   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

// });



test('Task2', async ({ page }) => {

  await page.goto('https://demoqa.com/select-menu');

  await page.locator('//select[@id="oldSelectMenu"]').selectOption({ index: 3 });

  await page.locator('//input[@id="react-select-4-input"]').fill('Green');
  await page.keyboard.press('Enter');

  await page.locator('//input[@id="react-select-4-input"]').fill('Blue');
  await page.keyboard.press('Enter');

});