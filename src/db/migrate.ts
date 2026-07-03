import { db } from './index';
import { migrate } from 'drizzle-orm/neon-http/migrator';

await migrate(db, { migrationsFolder: './src/db/migrations' });
