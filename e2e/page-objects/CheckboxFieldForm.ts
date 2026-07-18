import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';
import type { Page, Locator } from '@playwright/test';

export default class CheckboxFieldForm {
  readonly page: Page;
  readonly dialogContainer: Locator;

  readonly addButton: Locator;
  readonly saveButton: Locator;
  // top-level
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly defaultValueInput: Locator;
  // title
  readonly includeTitleButton: Locator;
  readonly titleTextInput: Locator;
  readonly titlePrioritySelect: Locator;
  readonly titleOrderSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialogContainer = page.getByRole('dialog', {
      name: 'Edit Checkbox Field Data',
    });

    this.addButton = this.dialogContainer.getByRole('button', { name: 'Add' });
    this.saveButton = this.dialogContainer.getByRole('button', {
      name: 'Save',
    });

    this.nameInput = this.dialogContainer.getByLabel('Name');
    this.descriptionInput = this.dialogContainer.getByLabel('Description');
    this.defaultValueInput = this.dialogContainer.getByLabel('Default Value');

    // title
    this.includeTitleButton = this.dialogContainer.getByRole('button', {
      name: 'Include Title',
    });
    this.titleTextInput = page.getByLabel('Title Text');
    // title priority
    this.titlePrioritySelect = page
      .getByRole('combobox')
      /** @TODO avoid index; index preferred since selecting through option requires option text */
      // .filter({ hasText: 'Select Title Priority' });
      .first();
    // title order
    this.titleOrderSelect = page
      .getByRole('combobox')
      // .filter({ hasText: 'Select Title Order' });
      .nth(1);
  }

  async selectTitlePriority(
    titlePriority: SchemaMap['checkbox']['titlePriority'],
  ) {
    await this.titlePrioritySelect.click();
    await this.page.getByRole('option', { name: titlePriority }).click();
  }
  async selectTitleOrder(titleOrder: SchemaMap['checkbox']['titleOrder']) {
    await this.titleOrderSelect.click();
    await this.page.getByRole('option', { name: titleOrder }).click();
  }

  async fillFieldForm(checkboxFieldData: SchemaMap['checkbox']) {
    // fill top-level
    await this.nameInput.fill(checkboxFieldData.fieldName);
    await this.descriptionInput.fill(checkboxFieldData.description);
    await this.defaultValueInput.setChecked(checkboxFieldData.defaultValue);
    // fill title
    await this.includeTitleButton.click();
    await this.titleTextInput.fill(checkboxFieldData.titleText);
    // fill title priority
    await this.selectTitlePriority(checkboxFieldData.titlePriority);
    // fill title order
    await this.selectTitleOrder(checkboxFieldData.titleOrder);
  }
}
