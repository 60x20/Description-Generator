import { db } from '@/db';
import { usersTable } from '@/db/schema';
import { eq } from 'drizzle-orm';

export default async function getUserPreferences(userId: string) {
  const userPreferences = (
    await db.select().from(usersTable).where(eq(usersTable.id, userId))
  )[0];

  return { maxTitleSize: userPreferences.max_title_size };
}
