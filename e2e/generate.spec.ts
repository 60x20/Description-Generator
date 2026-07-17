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
        const generatePage = new GeneratePage(page);
        // open creation form
        const checkboxFieldForm = await generatePage.openAddCheckboxFieldForm();

        await checkboxFieldForm.fillFieldForm(mockCheckboxFieldData);
        await checkboxFieldForm.addButton.click();

        // make sure created
        await expect(
          generatePage.getCheckboxField(mockCheckboxFieldData.fieldName),
        ).toBeVisible();
      });

      test('added elements should persist after reload', async ({ page }) => {
        const generatePage = new GeneratePage(page);
        // make sure added to DB
        await expect(
          generatePage.getCheckboxField(mockCheckboxFieldData.fieldName),
        ).toBeVisible();
      });

      test('selecting should trigger text generation and unselecting clear', async ({
        page,
      }) => {
        const generatePage = new GeneratePage(page);

        // select
        await generatePage
          .getCheckboxField(mockCheckboxFieldData.fieldName)
          .check();
        await expect(generatePage.generatedTitle).toHaveText(
          mockCheckboxFieldData.titleText,
        );
        await expect(generatePage.generatedDescription).toHaveText(
          mockCheckboxFieldData.description,
        );

        // unselect
        await generatePage
          .getCheckboxField(mockCheckboxFieldData.fieldName)
          .uncheck();
        await expect(generatePage.generatedTitle).not.toHaveText(
          mockCheckboxFieldData.titleText,
        );
        await expect(generatePage.generatedDescription).not.toHaveText(
          mockCheckboxFieldData.description,
        );
      });

      test('should handle edit', async ({ page }) => {
        const generatePage = new GeneratePage(page);

        // open edit form
        const checkboxFieldForm = await generatePage.openEditFieldForm(
          mockCheckboxFieldData.fieldName,
        );

        // edit button should be disabled if there are no changes
        await expect(checkboxFieldForm.saveButton).toBeDisabled();

        // edit inputs should be prepopulated
        // top-level
        await expect(checkboxFieldForm.nameInput).toHaveValue(
          mockCheckboxFieldData.fieldName,
        );
        await expect(checkboxFieldForm.descriptionInput).toHaveValue(
          mockCheckboxFieldData.description,
        );
        /** @TODO fix default value not being pre-populated */
        test.info().fixme(true, 'default value is not being pre-populated');
        await expect(checkboxFieldForm.defaultValueInput).toBeChecked({
          checked: mockCheckboxFieldData.defaultValue,
        });
        // title text
        await checkboxFieldForm.includeTitleButton.click();
        await expect(checkboxFieldForm.titleTextInput).toHaveValue(
          mockCheckboxFieldData.titleText,
        );
        // title priority
        await expect(checkboxFieldForm.titlePrioritySelect).toHaveText(
          mockCheckboxFieldData.titlePriority,
        );
        // title order
        await expect(checkboxFieldForm.titleOrderSelect).toHaveText(
          mockCheckboxFieldData.titleOrder,
        );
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
