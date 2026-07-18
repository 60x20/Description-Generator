import { test as setup } from '@playwright/test';
import { db } from '@/db';
import { sql } from 'drizzle-orm';

setup('Truncate Database', async () => {
  // make sure to only run against test DB
  if (
    process.env.DB_ENV === 'test' &&
    process.env.DATABASE_URL === undefined &&
    process.env.TEST_DATABASE_URL?.includes('localhost')
  ) {
    await db.execute(sql`TRUNCATE TABLE users RESTART IDENTITY CASCADE;`);
  } else {
    throw new Error(
      `[CRITICAL] Database truncation aborted. Expected DB_ENV to be 'test', but got '${process.env.DB_ENV}'.`,
    );
  }
});
