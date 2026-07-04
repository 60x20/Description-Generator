import { db } from '@/db';
import { fieldsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';

export default async function getDbFields(userId: string) {
  const fields = await db
    .select()
    .from(fieldsTable)
    .where(eq(fieldsTable.user_id, userId));

  return fields;
}
