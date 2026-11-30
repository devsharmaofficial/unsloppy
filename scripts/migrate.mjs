import { createClient } from '@libsql/client/web';
import { drizzle } from 'drizzle-orm/libsql/web';
import { migrate } from 'drizzle-orm/libsql/migrator';

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
if (!url || !authToken) {
  throw new Error('TURSO_DATABASE_URL and TURSO_AUTH_TOKEN must be configured before deployment.');
}
const client = createClient({ url, authToken });
try {
  await migrate(drizzle(client), { migrationsFolder: 'drizzle' });
  console.log('Database migrations applied.');
} finally {
  client.close();
}
