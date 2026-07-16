import { test, expect } from '@playwright/test';

test.describe('Landing', () => {
  test('has title', async ({ page }) => {
    await page.goto('');

    await expect(page).toHaveTitle('Description Generator');
  });
});

test.describe('/dashboard', () => {
  test.describe('index', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/dashboard');
    });

    test('should load dashboard', async ({ page }) => {
      await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    });
  });

  test.describe('/generate', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/dashboard/generate');
    });

    test('should display add button', async ({ page }) => {
      await expect(
        // since there could be multiple, make sure at least 1 exists
        page.getByRole('button', { name: 'Add Field' }).first(),
      ).toBeVisible();
    });
  });

});

