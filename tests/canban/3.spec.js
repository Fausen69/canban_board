const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 3. Создание карточки с заголовком, описанием и приоритетом', async ({ page }) => {
  await page.getByTestId('add-card-btn').click();
  await expect(page.getByTestId('card-dialog')).toBeVisible();
  
  await page.getByTestId('card-title-input').fill('Написать тесты');
  await page.getByTestId('card-description-input').fill('E2E');
  await page.getByTestId('card-priority-input').selectOption('high'); 
  
  await page.getByTestId('save-btn').click();
  
  await expect(page.getByTestId('card-dialog')).not.toBeVisible();
  
  const todoCards = page.getByTestId('cards-todo').getByTestId('card');
  await expect(todoCards).toHaveCount(1);
  await expect(todoCards.getByTestId('card-title')).toHaveText('Написать тесты');
  await expect(todoCards.getByTestId('card-description')).toHaveText('E2E');
  await expect(todoCards.getByTestId('card-priority')).toHaveText('Высокий');
  
  await expect(page.getByTestId('count-todo')).toHaveText('1');
  await expect(page.getByTestId('count-in-progress')).toHaveText('0');
  await expect(page.getByTestId('count-done')).toHaveText('0');
});
