import { db } from '@/db';
import {
  fieldsTable,
  selectOptionsTable,
} from '@/db/schema';
import { eq } from 'drizzle-orm';

export default async function getDbFieldsWithOptions(userId: string) {
  const fields = await db
    .select()
    .from(fieldsTable)
    .leftJoin(
      selectOptionsTable,
      eq(fieldsTable.id, selectOptionsTable.select_id),
    )
    .where(eq(fieldsTable.user_id, userId));

  return fields;
}
