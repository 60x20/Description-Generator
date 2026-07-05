import type { DbField } from '@/db/schema';
import type {
  AnyField,
  FieldMap,
  FieldMatrix,
} from '../_components/GeneratorComponents';

export default function parseAsFieldMatrix(dbFields: DbField[]): FieldMatrix {
  const fieldMatrix: FieldMatrix = [];

  for (const dbField of dbFields) {
    let UiField: AnyField;

    switch (dbField.field_type) {
      case 'checkbox': {
        const checkboxField: FieldMap[typeof dbField.field_type] = {
          type: 'checkbox',
          fieldName: dbField.field_name,
          description: dbField.description!,
          value: Boolean(dbField.default_value),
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
        const freeformField: FieldMap[typeof dbField.field_type] = {
          fieldName: dbField.field_name,

          ...(dbField.field_type === 'text'
            ? {
                type: 'text',
                value: (dbField.default_value as string | null) ?? '',
              }
            : {
                type: 'number',
                value:
                  typeof dbField.default_value === 'number'
                    ? dbField.default_value
                    : '', // allow empty input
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
    }

    if (fieldMatrix[dbField.row_index]) {
      fieldMatrix[dbField.row_index][dbField.column_index] = UiField;
    } else {
      const newRow: AnyField[] = [];
      newRow[dbField.column_index] = UiField;
      fieldMatrix[dbField.row_index] = newRow;
    }
  }

  return fieldMatrix;
}
