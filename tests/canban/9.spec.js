const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 9. Кнопка "→" двигает карточку вперёд', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Задача');
  await page.getByTestId('save-btn').click();
  
  const card = page.getByTestId('card').filter({ hasText: 'Задача' });
  await card.getByTestId('move-next').click();
  
  await expect(page.getByTestId('cards-in-progress').getByTestId('card')).toHaveCount(1);
  await expect(page.getByTestId('cards-todo').getByTestId('card')).toHaveCount(0);
  
  await expect(page.getByTestId('count-todo')).toHaveText('0');
  await expect(page.getByTestId('count-in-progress')).toHaveText('1');
  await expect(page.getByTestId('count-done')).toHaveText('0');
});
