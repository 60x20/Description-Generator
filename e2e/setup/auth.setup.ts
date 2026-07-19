import { expect, test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('');

  await page.getByRole('link', { name: 'Log In' }).click();

  await page.waitForURL(/.*.kinde.com/);

  await page.getByLabel('Email').fill(process.env.TEST_EMAIL!);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();

  await page
    .getByLabel('Password', { exact: true })
    .fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();

  await page.waitForURL('/dashboard');
  await expect(page).toHaveURL('/dashboard');

  await page.waitForLoadState('networkidle');

  await page.context().storageState({ path: authFile });
});
