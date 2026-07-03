import nextEnv from '@next/env';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

nextEnv.loadEnvConfig(process.cwd());

const sql = neon(process.env.DATABASE_URL as string);
export const db = drizzle(sql, { schema });
