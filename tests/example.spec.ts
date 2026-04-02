import { test, expect } from '@playwright/test';

test ('should add a new todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  await page.getByPlaceholder('What needs to be done?').fill('Buy groceries');
  await page.keyboard.press('Enter');

  await expect(page.getByText('Buy groceries')).toBeVisible();
});