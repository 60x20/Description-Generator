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
