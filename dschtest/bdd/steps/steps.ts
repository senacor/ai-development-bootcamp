import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given(/I am on the todo app at (.+)/, async ({ page }, url: string) => {
  await page.goto(url);
});

When('ich {string} als Todo eingebe und Enter drücke', async ({ page }, text: string) => {
  await page.fill('.new-todo', text);
  await page.keyboard.press('Enter');
});

Then('sehe ich {string} als Todo in der Liste', async ({ page }, text: string) => {
  await expect(page.locator('.todo-list li')).toContainText(text);
});
