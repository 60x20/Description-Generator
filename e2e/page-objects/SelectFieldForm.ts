import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';
import type { Page, Locator } from '@playwright/test';

export default class SelectFieldForm {
  readonly page: Page;
  readonly dialogContainer: Locator;

  readonly addButton: Locator;
  readonly saveButton: Locator;
  // top-level
  readonly nameInput: Locator;
  readonly defaultValueRadioGroup: Locator;
  // options
  readonly addOptionButton: Locator;
  readonly optionTitleTextInput: Locator;
  readonly optionTitlePrioritySelect: Locator;
  readonly optionTitleOrderSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialogContainer = page.getByRole('dialog', {
      name: 'Edit Select Field Data',
    });

    this.addButton = this.dialogContainer.getByRole('button', {
      name: 'Add',
      exact: true,
    });
    this.saveButton = this.dialogContainer.getByRole('button', {
      name: 'Save',
    });

    this.nameInput = this.dialogContainer.getByLabel('Name', { exact: true });
    this.defaultValueRadioGroup = this.dialogContainer.getByRole('radiogroup');

    this.addOptionButton = this.dialogContainer.getByRole('button', {
      name: 'Add Option',
    });

    // title
    this.optionTitleTextInput = page.getByLabel('Title Text');
    this.optionTitlePrioritySelect = page.getByRole('combobox').first();
    this.optionTitleOrderSelect = page.getByRole('combobox').nth(1);
  }

  async selectTitlePriority(
    titlePriority: SchemaMap['option']['titlePriority'],
  ) {
    await this.optionTitlePrioritySelect.click();
    await this.page.getByRole('option', { name: titlePriority }).click();
  }
  async selectTitleOrder(titleOrder: SchemaMap['option']['titleOrder']) {
    await this.optionTitleOrderSelect.click();
    await this.page.getByRole('option', { name: titleOrder }).click();
  }

  async fillFieldForm(selectFieldData: SchemaMap['select']) {
    // fill top-level
    await this.nameInput.fill(selectFieldData.fieldName);

    // since 1 option already exists, add length - 1 options
    for (let i = 0; i < selectFieldData.options.length - 1; i++)
      await this.addOptionButton.click();

    for (const [i, option] of selectFieldData.options.entries()) {
      await this.fillOption(option, i);
    }

    // select default
    if (
      selectFieldData.defaultValue !== '' &&
      selectFieldData.defaultValue !== 0
    )
      await this.defaultValueRadioGroup
        .getByRole('radio')
        .nth(selectFieldData.defaultValue - 1) // subtract 1 since empty option isn't shown
        .check();
  }

  async fillOption(optionData: SchemaMap['option'], index: number) {
    await this.page
      .getByLabel('Option Name')
      .nth(index)
      .fill(optionData.optionName);
    await this.page
      .getByLabel('Option Description')
      .nth(index)
      .fill(optionData.description);

    // fill title
    await this.page
      .getByRole('button', { name: 'Include Title' })
      .nth(index)
      .click();
    await this.optionTitleTextInput.fill(optionData.titleText);
    // fill title priority
    await this.selectTitlePriority(optionData.titlePriority);
    // fill title order
    await this.selectTitleOrder(optionData.titleOrder);
  }

  async selectOptionAsDefault(index: number) {
    await this.defaultValueRadioGroup.getByRole('radio').nth(index).check();
  }
  async deleteOption(index: number) {
    await this.page
      .getByRole('button', { name: 'Remove option' })
      .nth(index)
      .click();
  }
}
