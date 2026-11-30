import { createClient } from '@libsql/client/web';
import { drizzle } from 'drizzle-orm/libsql/web';
import { migrate } from 'drizzle-orm/libsql/migrator';

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;

if (!url || !authToken) {
  console.warn('[NOTICE] TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are not set. Skipping database migrations during build.');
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
  // Allow deployment build to proceed while alerting in logs
}
