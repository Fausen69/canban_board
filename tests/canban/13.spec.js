const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');
});

test('Тест 13. Фильтр по приоритету', async ({ page }) => {
  const createCard = async (title, priority) => {
    await page.getByTestId('add-card-btn').click();
    await page.getByTestId('card-title-input').fill(title);
    await page.getByTestId('card-priority-input').selectOption(priority);
    await page.getByTestId('save-btn').click();
  };

  await createCard('Важная', 'high');
  await createCard('Средняя', 'medium');
  await createCard('Низкая', 'low');

  await page.getByTestId('filter-priority').selectOption('high');
  const highCards = page.getByTestId('cards-todo').getByTestId('card');
  await expect(highCards).toHaveCount(1);
  await expect(highCards.getByTestId('card-priority')).toHaveText('Высокий');

  await page.getByTestId('filter-priority').selectOption('');
  await expect(page.getByTestId('cards-todo').getByTestId('card')).toHaveCount(3);
});
