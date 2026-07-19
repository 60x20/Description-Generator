import nextEnv from '@next/env';
import * as schema from './schema';
// Neon
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
// Node Postgres (for local testing)
import { Pool } from 'pg';
import { drizzle as drizzlePg } from 'drizzle-orm/node-postgres';

nextEnv.loadEnvConfig(process.cwd());

export const db = (() => {
  if (process.env.DB_ENV === 'test') {
    // use local DB server in test mode
    const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL! });
    return drizzlePg(pool, { schema });
  } else {
    const sql = neon(process.env.DATABASE_URL!);
    return drizzleNeon(sql, { schema });
  }
})();
