import type { FieldCoords } from '@/app/dashboard/generate/_components/GeneratorComponents';
import { db } from '@/db';
import { fieldsTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

export type RemoveDbFieldParams = FieldCoords & { userId: string };

export default async function removeDbField({
  row,
  column,
  userId,
}: RemoveDbFieldParams) {
  await db
    .delete(fieldsTable)
    .where(
      and(
        eq(fieldsTable.user_id, userId),
        eq(fieldsTable.row_index, row),
        eq(fieldsTable.column_index, column),
      ),
    );
}
