const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 12. Поиск по заголовку и описанию', async ({ page }) => {
  const createCard = async (title, desc) => {
    await page.getByTestId('add-card-btn').click();
    await page.getByTestId('card-title-input').fill(title);
    await page.getByTestId('card-description-input').fill(desc);
    await page.getByTestId('save-btn').click();
  };

  await createCard('Купить хлеб', 'Продукты');
  await createCard('Написать отчёт', 'Для работы');
  await createCard('Позвонить маме', '');

  await page.getByTestId('search').fill('хлеб');
  await expect(page.getByTestId('card').filter({ hasText: 'Купить хлеб' })).toBeVisible();
  await expect(page.getByTestId('card').filter({ hasText: 'Написать отчёт' })).not.toBeVisible();
  
  await page.getByTestId('search').fill('работы');
  await expect(page.getByTestId('card').filter({ hasText: 'Написать отчёт' })).toBeVisible();
  await expect(page.getByTestId('card').filter({ hasText: 'Купить хлеб' })).not.toBeVisible();
  
  await page.getByTestId('search').fill('');
  await expect(page.getByTestId('card')).toHaveCount(3);
});
