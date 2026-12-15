const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 7. Удаление карточки', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Первая');
  await page.getByTestId('save-btn').click();
  
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Вторая');
  await page.getByTestId('save-btn').click();
  
  const firstCard = page.getByTestId('card').filter({ hasText: 'Первая' });
  await firstCard.getByTestId('delete-card').click();
  
  const todoCards = page.getByTestId('cards-todo').getByTestId('card');
  await expect(todoCards).toHaveCount(1);
  await expect(todoCards.first().getByTestId('card-title')).toHaveText('Вторая');
  await expect(page.getByTestId('count-todo')).toHaveText('1');
});
