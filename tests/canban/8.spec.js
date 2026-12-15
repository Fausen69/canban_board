const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 8. Кнопка "Очистить всё"', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Карточка 1');
  await page.getByTestId('save-btn').click();
  
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Карточка 2');
  await page.getByTestId('save-btn').click();
  
  const card1 = page.getByTestId('card').filter({ hasText: 'Карточка 1' });
  await card1.getByTestId('move-next').click();
  
  await page.getByTestId('clear-all').click();
  
  await expect(page.getByTestId('card')).toHaveCount(0);
  await expect(page.getByTestId('count-todo')).toHaveText('0');
  await expect(page.getByTestId('count-in-progress')).toHaveText('0');
  await expect(page.getByTestId('count-done')).toHaveText('0');
  
  await expect(page.getByTestId('empty-todo')).toBeVisible();
  await expect(page.getByTestId('empty-in-progress')).toBeVisible();
  await expect(page.getByTestId('empty-done')).toBeVisible();
});
