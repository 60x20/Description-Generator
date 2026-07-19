import type { DbSelectOption } from '@/db/schema';
import {
  emptyOption,
  type ValidOption,
  type UiField,
  type FieldMap,
  type FieldMatrix,
} from '../_components/GeneratorComponents';
import type { DbFieldsWithOptions } from '@/lib/queries/getDbFields';

interface ParseAsFieldMatrixParams {
  dbFieldsWithOptions: DbFieldsWithOptions;
}
export default function parseAsFieldMatrix({
  dbFieldsWithOptions,
}: ParseAsFieldMatrixParams): FieldMatrix {
  const fieldMatrix: FieldMatrix = [];

  for (const dbField of dbFieldsWithOptions.fields) {
    let UiField: UiField;

    switch (dbField.field_type) {
      case 'checkbox': {
        const checkboxField: FieldMap[typeof dbField.field_type] = {
          type: 'checkbox',
          fieldName: dbField.field_name,
          description: dbField.description!,
          value: Boolean(dbField.default_value),
          defaultValue:
            dbField.default_value === null
              ? undefined
              : Boolean(dbField.default_value),
          ...(dbField.title
            ? {
                title: {
                  text: dbField.title,
                  priority: dbField.title_priority ?? undefined,
                  order: dbField.title_order ?? undefined,
                },
              }
            : {}),
        };

        UiField = checkboxField;

        break;
      }
      case 'number':
      case 'text': {
        const defaultValue = {
          get text() {
            return typeof dbField.default_value === 'string'
              ? dbField.default_value
              : /** @TODO since typed as JSONB, DB might store the string as number ("1" => 1) */
                typeof dbField.default_value === 'number'
                ? String(dbField.default_value || 0)
                : undefined;
          },
          get number() {
            return typeof dbField.default_value === 'number'
              ? dbField.default_value
              : undefined;
          },
        };

        const freeformField: FieldMap[typeof dbField.field_type] = {
          fieldName: dbField.field_name,

          ...(dbField.field_type === 'text'
            ? {
                type: 'text',
                value: defaultValue.text || '',
                defaultValue: defaultValue.text,
              }
            : {
                type: 'number',
                value: defaultValue.number || '', // allow empty input
                defaultValue: defaultValue.number,
              }),

          ...(dbField.add_to_title === true
            ? {
                title: {
                  addToTitle: dbField.add_to_title,
                  priority: dbField.title_priority ?? undefined,
                  order: dbField.title_order ?? undefined,
                },
              }
            : {}),
        };

        UiField = freeformField;

        break;
      }
      case 'select': {
        const dbSelectOptions: DbSelectOption[] =
          dbFieldsWithOptions.selectOptions[dbField.id];

        const options: ValidOption[] = dbSelectOptions.map(
          (dbSelectOption) => ({
            description: dbSelectOption.description,
            optionName: dbSelectOption.option_name,
            ...(dbSelectOption.title
              ? {
                  title: {
                    text: dbSelectOption.title,
                    priority: dbSelectOption.title_priority ?? undefined,
                    order: dbSelectOption.title_order ?? undefined,
                  },
                }
              : {}),
          }),
        );

        const defaultValue =
          typeof dbField.default_value === 'number'
            ? dbField.default_value
            : undefined;

        const selectField: FieldMap[typeof dbField.field_type] = {
          type: 'select',
          fieldName: dbField.field_name,
          value: defaultValue || 0, // default to no-select
          defaultValue: defaultValue,
          options: [
            emptyOption,
            // assert since selects without options are filtered out after retrieval from DB
            ...(options as [ValidOption, ...ValidOption[]]),
          ],
        };

        UiField = selectField;

        break;
      }
    }

    if (fieldMatrix[dbField.row_index]) {
      fieldMatrix[dbField.row_index]![dbField.column_index] = UiField;
    } else {
      const newRow: UiField[] = [];
      newRow[dbField.column_index] = UiField;
      fieldMatrix[dbField.row_index] = newRow;
    }
  }

  return fieldMatrix;
}
