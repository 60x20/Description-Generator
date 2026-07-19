import { test as setup } from '@playwright/test';
import { db } from '@/db';
import { sql } from 'drizzle-orm';
import addUser from '@/lib/queries/addUser';

setup('Truncate Database', async () => {
  // make sure to only run against test DB
  if (
    process.env.DB_ENV === 'test' &&
    process.env.DATABASE_URL === undefined &&
    process.env.TEST_DATABASE_URL?.includes('localhost')
  ) {
    await db.execute(sql`TRUNCATE TABLE users RESTART IDENTITY CASCADE;`);

    // seed user since it's deleted too
    await addUser({
      id: process.env.TEST_ID!,
      username: 'tester',
      email: process.env.TEST_EMAIL!,
    });
  } else {
    throw new Error(
      `[CRITICAL] Database truncation aborted. Expected DB_ENV to be 'test', but got '${process.env.DB_ENV}'.`,
    );
  }
});
