const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 2. Пустая доска: счётчики 0, пустые состояния видны', async ({ page }) => {
  await expect(page.getByTestId('empty-todo')).toBeVisible();
  await expect(page.getByTestId('empty-in-progress')).toBeVisible();
  await expect(page.getByTestId('empty-done')).toBeVisible();
  
  await expect(page.getByTestId('count-todo')).toHaveText('0');
  await expect(page.getByTestId('count-in-progress')).toHaveText('0');
  await expect(page.getByTestId('count-done')).toHaveText('0');
  
  await expect(page.getByTestId('card')).toHaveCount(0);
});
