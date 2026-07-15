import { loadEnvConfig } from '@next/env';
import { defineConfig } from 'drizzle-kit';

loadEnvConfig(process.cwd());

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  dbCredentials: {
    url:
      process.env.DB_ENV === 'test'
        ? process.env.TEST_DATABASE_URL!
        : process.env.DATABASE_URL!,
  },
});
