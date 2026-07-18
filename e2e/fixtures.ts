/* eslint-disable react-hooks/rules-of-hooks -- unrelated since react isn't used */
import { test as base, expect } from '@playwright/test';
import DashboardPage from './page-objects/DashboardPage';
import GeneratePage from './page-objects/GeneratePage';

export const test = base.extend<{
  dashboardPage: DashboardPage;
  generatePage: GeneratePage;
}>({
  async dashboardPage({ page }, use) {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto();

    await use(dashboardPage);
  },
  async generatePage({ page }, use) {
    const generatePage = new GeneratePage(page);

    await generatePage.goto();

    await use(generatePage);
  },
});

export { expect };
