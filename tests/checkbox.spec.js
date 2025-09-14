import { test } from '@playwright/test';

test('Checkbox Actions', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/checkboxes");
await page.check("//input[1]");
await page.waitForTimeout(3000);
});

test('Uncheckbox Actions', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/checkboxes");
await page.uncheck("//input[2]");
await page.waitForTimeout(3000);
});

test('Type actions' , async({page})=>{
 await page.goto("https://demo.playwright.dev/todomvc/#/");
 await page.type("//input[@placeholder='What needs to be done?']","My Demo Test",{delay: 200});
 await page.waitForTimeout(3000);
 
})

test('Select Option', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.mouse.wheel(0,100);
    await page.click("//a[normalize-space()='Dropdown']");
    await page.selectOption("#dropdown", "1");
    await page.waitForTimeout(3000);

})