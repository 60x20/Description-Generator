import type { Locator, Page } from '@playwright/test';

export default class GeneratePage {
  readonly page: Page;
  readonly firstAddFieldButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstAddFieldButton = page
      .getByRole('button', { name: 'Add Field' })
      .first();
  }

  async goto() {
    await this.page.goto('/dashboard/generate');
  }
}
