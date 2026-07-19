import type { Locator, Page } from '@playwright/test';

export default class DashboardPage {
  readonly page: Page;
  readonly logOutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logOutButton = page.getByRole('link', { name: 'Log out' });
  }

  async goto() {
    await this.page.goto('/dashboard');
  }
}
