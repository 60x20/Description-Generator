import type { Locator, Page } from '@playwright/test';
import CheckboxFieldForm from './CheckboxFieldForm';
import SelectFieldForm from './SelectFieldForm';

export default class GeneratePage {
  readonly page: Page;
  readonly firstAddFieldButton: Locator;
  readonly generatedTitle: Locator;
  readonly generatedDescription: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstAddFieldButton = page
      .getByRole('button', { name: 'Add Field' })
      .first();

    this.generatedTitle = page.getByTestId('generated-title');
    this.generatedDescription = page.getByTestId('generated-description');
  }

  getCheckboxField(fieldName: string) {
    return this.page.getByRole('checkbox', { name: fieldName });
  }
  async openFieldContextMenu(fieldName: string) {
    await this.page
      .locator('label', { hasText: fieldName })
      .click({ button: 'right' });
  }
  async openEditFieldForm(fieldName: string) {
    await this.openFieldContextMenu(fieldName);

    await this.page.getByRole('menuitem', { name: 'Edit' }).click();

    return new CheckboxFieldForm(this.page);
  }
  async deleteField(fieldName: string) {
    await this.openFieldContextMenu(fieldName);

    this.page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.page.getByRole('menuitem', { name: 'Delete' }).click();
  }
  async openAddCheckboxFieldForm() {
    await this.firstAddFieldButton.click();
    await this.page.getByRole('button', { name: 'Add Checkbox Field' }).click();

    return new CheckboxFieldForm(this.page);
  }

  getSelectField(fieldName: string) {
    return this.page.getByRole('combobox', { name: fieldName });
  }
  async openSelectFieldContextMenu(selectField: Locator) {
    await selectField.click({ button: 'right' });
  }
  async openSelectEditFieldForm(selectField: Locator) {
    await this.openSelectFieldContextMenu(selectField);
    await this.page.getByRole('menuitem', { name: 'Edit' }).click();

    return new SelectFieldForm(this.page);
  }
  async openAddSelectFieldForm() {
    await this.firstAddFieldButton.click();
    await this.page.getByRole('button', { name: 'Add Select Field' }).click();

    return new SelectFieldForm(this.page);
  }

  async goto() {
    await this.page.goto('/dashboard/generate');
  }
}
