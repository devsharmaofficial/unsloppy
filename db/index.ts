import { createClient } from "@libsql/client/web";
import { drizzle } from "drizzle-orm/libsql/web";
import * as schema from "./schema";

let database: ReturnType<typeof connect> | undefined;
function connect() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;
  if (!url || !authToken) throw new Error("Production database is not configured.");
  return drizzle(createClient({ url, authToken }), { schema });
}
export function getDb() {
  return database ??= connect();
}
