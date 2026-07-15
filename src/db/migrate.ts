import { db } from './index';
import type * as schema from './schema';
// Neon
import { migrate as neonMigrate } from 'drizzle-orm/neon-http/migrator';
import type { NeonHttpDatabase } from 'drizzle-orm/neon-http';
// node postgres
import { migrate as pgMigrate } from 'drizzle-orm/node-postgres/migrator';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

if (process.env.DB_ENV === 'test') {
  await pgMigrate(db as NodePgDatabase<typeof schema>, {
    migrationsFolder: './src/db/migrations',
  });
} else {
  await neonMigrate(db as NeonHttpDatabase<typeof schema>, {
    migrationsFolder: './src/db/migrations',
  });
}
