import { createClient } from '@libsql/client/web';
import { drizzle } from 'drizzle-orm/libsql/web';
import { migrate } from 'drizzle-orm/libsql/migrator';

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;

if (!url || !authToken) {
  console.warn('[NOTICE] TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are not set. Skipping database migrations during build.');
  if (process.env.VERCEL === '1' && process.env.VERCEL_ENV === 'production') {
    console.error('[ERROR] Production deployment requires TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.');
    process.exit(1);
  }
  process.exit(0);
}

try {
  const client = createClient({ url, authToken });
  try {
    await migrate(drizzle(client), { migrationsFolder: 'drizzle' });
    console.log('Database migrations applied successfully.');
  } finally {
    client.close();
  }
} catch (err) {
  console.error('Failed to run database migrations:', err);
  process.exitCode = 1;
}
