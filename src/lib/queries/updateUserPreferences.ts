import { db } from '@/db';
import { usersTable } from '@/db/schema';
import { eq } from 'drizzle-orm';

export interface UpdateUserPreferencesParams {
  userId: string;
  maxTitleSize: number;
}
export default async function updateUserPreferences({
  userId,
  maxTitleSize,
}: UpdateUserPreferencesParams) {
  await db
    .update(usersTable)
    .set({ max_title_size: maxTitleSize })
    .where(eq(usersTable.id, userId));
}
