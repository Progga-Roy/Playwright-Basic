
import { test } from '@playwright/test';

test('Double Click', async ({ page }) => {
  await page.goto("https://testkru.com/");
  await page.mouse.wheel(0,200);
  await page.click("//a[@id='sidebarButtons']");
  await page.dblclick("//button[@id='doubleClick']");
  await page.click("//button[@id='rightClick']",{ button: 'right' });
  await page.click("//button[@id='leftClick']",{button: 'left'});
  await page.click("//button[@id='disabledButton']".isDisabled());
  await page.waitForTimeout(3000);
});