const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 1. Страница отображает три колонки', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Канбан-доска' })).toBeVisible();
  await expect(page.getByTestId('column-todo')).toBeVisible();
  await expect(page.getByTestId('column-in-progress')).toBeVisible();
  await expect(page.getByTestId('column-done')).toBeVisible();
});
