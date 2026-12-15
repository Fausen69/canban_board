const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 11. На границах колонок кнопки перемещения скрыты', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Задача');
  await page.getByTestId('save-btn').click();
  
  const card = page.getByTestId('card').filter({ hasText: 'Задача' });
  
  await expect(card.getByTestId('move-prev')).not.toBeVisible();
  await expect(card.getByTestId('move-next')).toBeVisible();
  
  await card.getByTestId('move-next').click();
  await card.getByTestId('move-next').click();
  
  await expect(card.getByTestId('move-next')).not.toBeVisible();
  await expect(card.getByTestId('move-prev')).toBeVisible();
  
  await card.getByTestId('move-prev').click();
  
  await expect(card.getByTestId('move-prev')).toBeVisible();
  await expect(card.getByTestId('move-next')).toBeVisible();
});
