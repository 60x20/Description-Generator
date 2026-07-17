import { test, expect } from '@playwright/test';

import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';
import GeneratePage from './page-objects/GeneratePage';
import DashboardPage from './page-objects/DashboardPage';

test.describe('Landing', () => {
  test('has title', async ({ page }) => {
    await page.goto('');

    await expect(page).toHaveTitle('Description Generator');
  });
});

const mockCheckboxFieldData: SchemaMap['checkbox'] = {
  fieldName: 'For Sale',
  description: "It's for sale.",
  defaultValue: true, // make sure checked since it's tested
  titleText: 'For Sale', // make sure title exists since it's tested
  titlePriority: 'high',
  titleOrder: 'left',
};

test.describe('/dashboard', () => {
  test.describe('index', () => {
    test.beforeEach(async ({ page }) => {
      await new DashboardPage(page).goto();
    });

    test('should load dashboard', async ({ page }) => {
      await expect(new DashboardPage(page).logOutButton).toBeVisible();
    });
  });

  test.describe('/generate', () => {
    test.beforeEach(async ({ page }) => {
      await new GeneratePage(page).goto();
    });

    test('should display add button', async ({ page }) => {
      /** @TODO check edit mode too */
      await expect(
        // since there could be multiple, make sure at least 1 exists
        new GeneratePage(page).firstAddFieldButton,
      ).toBeVisible();
    });

    test.describe.serial('CRUD flow', () => {
      test('should add a new field', async ({ page }) => {
        // open creation form
        await page.getByRole('button', { name: 'Add Field' }).first().click();
        await page.getByRole('button', { name: 'Add Checkbox Field' }).click();

        // fill top-level
        await page.getByLabel('Name').fill(mockCheckboxFieldData.fieldName);
        await page
          .getByLabel('Description')
          .fill(mockCheckboxFieldData.description);
        await page
          .getByLabel('Default Value')
          .setChecked(mockCheckboxFieldData.defaultValue);

        // fill title
        await page.getByRole('button', { name: 'Include Title' }).click();
        await page
          .getByLabel('Title Text')
          .fill(mockCheckboxFieldData.titleText);
        // fill title priority
        await page
          .getByRole('combobox')
          .filter({ hasText: 'Select Title Priority' })
          .click();
        await page
          .getByRole('option', { name: mockCheckboxFieldData.titlePriority })
          .click();
        // fill title order
        await page
          .getByRole('combobox')
          .filter({ hasText: 'Select Title Order' })
          .click();
        await page
          .getByRole('option', { name: mockCheckboxFieldData.titleOrder })
          .click();

        // trigger create
        await page.getByRole('button', { name: 'Add' }).click();

        // make sure created
        await expect(
          page.getByRole('checkbox', { name: mockCheckboxFieldData.fieldName }),
        ).toBeVisible();
      });

      test('added elements should persist after reload', async ({ page }) => {
        // make sure added to DB
        await expect(
          page.getByRole('checkbox', { name: mockCheckboxFieldData.fieldName }),
        ).toBeVisible();
      });

      test('selecting should trigger text generation and unselecting clear', async ({
        page,
      }) => {
        // select
        await page
          .getByRole('checkbox', { name: mockCheckboxFieldData.fieldName })
          .check();
        await expect(page.getByTestId('generated-title')).toHaveText(
          mockCheckboxFieldData.titleText,
        );
        await expect(page.getByTestId('generated-description')).toHaveText(
          mockCheckboxFieldData.description,
        );

        // unselect
        await page
          .getByRole('checkbox', { name: mockCheckboxFieldData.fieldName })
          .uncheck();
        await expect(page.getByTestId('generated-title')).not.toHaveText(
          mockCheckboxFieldData.titleText,
        );
        await expect(page.getByTestId('generated-description')).not.toHaveText(
          mockCheckboxFieldData.description,
        );
      });

      test('should handle edit', async ({ page }) => {
        // open context menu
        await page
          .locator('label', { hasText: mockCheckboxFieldData.fieldName })
          .click({ button: 'right' });

        await page.getByRole('menuitem', { name: 'Edit' }).click();

        // edit button should be disabled if there are no changes
        await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();

        // edit inputs should be prepopulated
        // top-level
        await expect(page.getByLabel('Name')).toHaveValue(
          mockCheckboxFieldData.fieldName,
        );
        await expect(page.getByLabel('Description')).toHaveValue(
          mockCheckboxFieldData.description,
        );
        /** @TODO fix default value not being pre-populated */
        test.info().fixme(true, 'default value is not being pre-populated');
        await expect(page.getByLabel('Default Value')).toBeChecked({
          checked: mockCheckboxFieldData.defaultValue,
        });
        // title text
        await page.getByRole('button', { name: 'Include Title' }).click();
        await expect(page.getByLabel('Title Text')).toHaveValue(
          mockCheckboxFieldData.titleText,
        );
        // title priority
        await expect(
          page
            .getByRole('combobox')
            .filter({ hasText: mockCheckboxFieldData.titlePriority }),
        ).toBeVisible();
        // title order
        await expect(
          page
            .getByRole('combobox')
            .filter({ hasText: mockCheckboxFieldData.titleOrder }),
        ).toBeVisible();
      });

      test('should delete the field', async ({ page }) => {
        // open context menu
        await page
          .locator('label', { hasText: mockCheckboxFieldData.fieldName })
          .click({ button: 'right' });

        page.on('dialog', async (dialog) => {
          await dialog.accept();
        });
        await page.getByRole('menuitem', { name: 'Delete' }).click();

        await expect(
          page.getByRole('checkbox', { name: mockCheckboxFieldData.fieldName }),
        ).not.toBeVisible();
      });

      test('deletion should persist after reload', async ({ page }) => {
        await expect(
          page.getByRole('checkbox', { name: mockCheckboxFieldData.fieldName }),
        ).not.toBeVisible();
      });
  });
});
