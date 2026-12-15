const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 5. Отмена не создаёт карточку', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Черновик');
  await page.getByTestId('cancel-btn').click();
  
  await expect(page.getByTestId('card-dialog')).not.toBeVisible();
  await expect(page.getByTestId('card')).toHaveCount(0);
  
  await page.getByTestId('add-card-btn').click();
  await expect(page.getByTestId('card-title-input')).toHaveValue('');
});
