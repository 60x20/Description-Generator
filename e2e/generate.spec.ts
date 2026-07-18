import { test, expect } from './fixtures';

import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';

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
const mockUpdatedCheckboxFieldData: SchemaMap['checkbox'] = {
  fieldName: 'Vacant',
  description: "It's Vacant.",
  defaultValue: true,
  titleText: 'Vacant',
  titlePriority: 'mid',
  titleOrder: 'right',
};

test.describe('/dashboard', () => {
  test.describe('index', () => {
    test('should load dashboard', async ({ dashboardPage }) => {
      await expect(dashboardPage.logOutButton).toBeVisible();
    });
  });

  test.describe('/generate', () => {
    test('should display add button', async ({ generatePage }) => {
      /** @TODO check edit mode too */
      await expect(
        // since there could be multiple, make sure at least 1 exists
        generatePage.firstAddFieldButton,
      ).toBeVisible();
    });

    test.describe.serial('CRUD flow', () => {
      /** @TODO add tests for other fields */
      test('should add a new field', async ({ generatePage }) => {
        // open creation form
        const checkboxFieldForm = await generatePage.openAddCheckboxFieldForm();

        await checkboxFieldForm.fillFieldForm(mockCheckboxFieldData);
        await checkboxFieldForm.addButton.click();

        // make sure created
        await expect(
          generatePage.getCheckboxField(mockCheckboxFieldData.fieldName),
        ).toBeVisible();
      });

      test('added elements should persist after reload', async ({
        generatePage,
      }) => {
        // make sure added to DB
        await expect(
          generatePage.getCheckboxField(mockCheckboxFieldData.fieldName),
        ).toBeVisible();
      });

      test('selecting should trigger text generation and unselecting clear', async ({
        generatePage,
      }) => {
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

      test('should handle edit', async ({ generatePage }) => {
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

        // edit field data
        await checkboxFieldForm.fillFieldForm(mockUpdatedCheckboxFieldData);
        await checkboxFieldForm.saveButton.click();

        // should have applied changes
        await expect(
          generatePage.getCheckboxField(mockCheckboxFieldData.fieldName),
        ).not.toBeVisible();
        await expect(
          generatePage.getCheckboxField(mockUpdatedCheckboxFieldData.fieldName),
        ).toBeVisible();

        // should persist after reload
        await generatePage.page.reload();
        await expect(
          generatePage.getCheckboxField(mockUpdatedCheckboxFieldData.fieldName),
        ).toBeVisible();
      });

      test('should delete the field', async ({ generatePage }) => {
        await generatePage.deleteField(mockUpdatedCheckboxFieldData.fieldName);

        // make sure deleted
        await expect(
          generatePage.getCheckboxField(mockUpdatedCheckboxFieldData.fieldName),
        ).not.toBeVisible();
      });

      test('deletion should persist after reload', async ({ generatePage }) => {
        await expect(
          generatePage.getCheckboxField(mockUpdatedCheckboxFieldData.fieldName),
        ).not.toBeVisible();
      });

      test('add button should be visible after deletion', async ({
        generatePage,
      }) => {
        await expect(generatePage.firstAddFieldButton).toBeVisible();
      });
    });
  });
});
