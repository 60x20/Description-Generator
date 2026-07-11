import { db } from '@/db';
import {
  type DbField,
  type DbSelectOption,
  fieldsTable,
  selectOptionsTable,
} from '@/db/schema';
import { eq } from 'drizzle-orm';

export interface DbFieldsWithOptions {
  fields: DbField[];
  selectOptions: Record<number, DbSelectOption[]>;
}

export default async function getDbFieldsWithOptions(
  userId: string,
): Promise<DbFieldsWithOptions> {
  const fields = await db
    .select()
    .from(fieldsTable)
    .leftJoin(
      selectOptionsTable,
      eq(fieldsTable.id, selectOptionsTable.select_id),
    )
    .where(eq(fieldsTable.user_id, userId));

  // clean up for convenience; make sure fields are unique
  const dbFieldsWithOptions: DbFieldsWithOptions = {
    fields: [],
    selectOptions: {},
  };
  fields.forEach((fieldWithOptions) => {
    const dbField: DbField = fieldWithOptions.fields;
    if (dbField.field_type === 'select') {
      const selectOption: DbSelectOption | null =
        fieldWithOptions.select_options;
      /** @TODO this should never happen; skipping could cause adding to fail, since the empty entry is still in DB */
      if (selectOption === null) return; // skip the select field if it doesn't have any options at all
      if (selectOption.select_id in dbFieldsWithOptions.selectOptions) {
        // since already initialized; avoid pushing the field
        dbFieldsWithOptions.selectOptions[selectOption.select_id].push(
          selectOption,
        );
      } else {
        // initialize options and also push the field for the first time
        dbFieldsWithOptions.selectOptions[selectOption.select_id] = [
          selectOption,
        ];
        dbFieldsWithOptions.fields.push(dbField);
      }
    } else {
      dbFieldsWithOptions.fields.push(dbField);
    }
  });

  return dbFieldsWithOptions;
}
