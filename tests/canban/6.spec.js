const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 6. Редактирование карточки', async ({ page }) => {

  await page.getByTestId('add-card-btn').click();
  await page.getByTestId('card-title-input').fill('Старый заголовок');
  await page.getByTestId('card-priority-input').selectOption('low');
  await page.getByTestId('save-btn').click();

  const oldCard = page.getByTestId('card').filter({ hasText: 'Старый заголовок' });
  await oldCard.getByTestId('edit-card').click();

  await expect(page.getByTestId('card-dialog')).toBeVisible();
  await expect(page.getByTestId('card-title-input')).toHaveValue('Старый заголовок');

  await page.getByTestId('card-title-input').fill('Новый заголовок');
  await page.getByTestId('card-priority-input').selectOption('high');
  await page.getByTestId('save-btn').click();

  const newCard = page.getByTestId('card').filter({ hasText: 'Новый заголовок' });
  await expect(newCard.getByTestId('card-title')).toHaveText('Новый заголовок');
  await expect(newCard.getByTestId('card-priority')).toHaveText('Высокий');

  await expect(page.getByTestId('card')).toHaveCount(1);
});
