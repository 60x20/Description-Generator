import type {
  FieldMap,
  ValidOption,
} from '@/app/dashboard/generate/_components/GeneratorComponents';
import { db } from '@/db';
import { fieldsTable, selectOptionsTable } from '@/db/schema';

export type AddDbFieldParams = (
  | AddDbFieldParamsBase<'checkbox'>
  | AddDbFieldParamsBase<'number'>
  | AddDbFieldParamsBase<'text'>
  | AddDbFieldParamsBase<'select'>
) & { userId: string };

interface AddDbFieldParamsBase<T extends keyof FieldMap> {
  row: number;
  column: number;
  uiFieldData: FieldMap[T];
  defaultValue?: FieldMap[T]['value'];
}
export default async function addDbField({
  row,
  column,
  uiFieldData,
  defaultValue,
  userId,
}: AddDbFieldParams) {
  const {
    0: { fieldId },
  } = await db
    .insert(fieldsTable)
    .values({
      user_id: userId,
      field_type: uiFieldData.type,
      row_index: row,
      column_index: column,
      field_name: uiFieldData.fieldName,

      ...(uiFieldData.type !== 'select' && uiFieldData.title
        ? {
            ...(uiFieldData.type === 'checkbox'
              ? { title: uiFieldData.title.text }
              : { add_to_title: uiFieldData.title.addToTitle }),
            title_priority: uiFieldData.title.priority,
            title_order: uiFieldData.title.order,
          }
        : {}),

      default_value: defaultValue,
      ...(uiFieldData.type === 'checkbox'
        ? { description: uiFieldData.description }
        : {}),
    })
    .returning({
      fieldId: fieldsTable.id,
    });

  if (uiFieldData.type === 'select') {
    const validOptions: ValidOption[] = uiFieldData.options.slice(
      1,
    ) as ValidOption[]; // 0th is invalid

    await db.insert(selectOptionsTable).values(
      validOptions.map((option) => ({
        description: option.description,
        option_name: option.optionName,
        select_id: fieldId,
        ...(option.title
          ? {
              title: option.title.text,
              title_priority: option.title.priority,
              title_order: option.title.order,
            }
          : {}),
      })),
    );
  }
}
