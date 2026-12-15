const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 4. Валидация: пустой заголовок не создаёт карточку', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-description-input').fill('Описание');
  await page.getByTestId('card-title-input').fill(' '); 
  
  await page.getByTestId('save-btn').click();
  
  await expect(page.getByTestId('card-error')).toBeVisible();
  await expect(page.getByTestId('card-error')).toContainText('Заголовок обязателен');
  await expect(page.getByTestId('card')).toHaveCount(0);
  await expect(page.getByTestId('card-dialog')).toBeVisible();
});
