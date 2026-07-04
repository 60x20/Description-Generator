import type { FieldMap } from '@/app/dashboard/generate/_components/GeneratorComponents';
import { db } from '@/db';
import { fieldsTable } from '@/db/schema';

export type AddDbFieldParams = AddCheckboxFieldParams & {
  userId: string;
};
interface AddCheckboxFieldParams {
  row: number;
  column: number;
  uiFieldData: FieldMap['checkbox'];
  defaultValue: FieldMap['checkbox']['value'];
export default async function addDbField(
  { row, column, uiFieldData, defaultValue, userId }: AddDbFieldParams,
) {
  switch (uiFieldData.type) {
    case 'checkbox': {
      await db.insert(fieldsTable).values({
        user_id: userId,
        field_type: 'checkbox',
        row_index: row,
        column_index: column,
        field_name: uiFieldData.fieldName,

        ...(uiFieldData.title
          ? {
              title: uiFieldData.title.text,
              title_priority: uiFieldData.title.priority,
              title_order: uiFieldData.title.order,
            }
          : {}),

        default_value: defaultValue,
        description: uiFieldData.description,
      });
      break;
    }
  }
}
