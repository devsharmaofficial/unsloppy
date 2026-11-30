import {sql} from 'drizzle-orm';
import {getDb} from '../../../db';

export async function GET(){
 const checks={database:false,blob:Boolean(process.env.BLOB_READ_WRITE_TOKEN),payments:Boolean(process.env.STRIPE_SECRET_KEY&&process.env.PAYMENT_WEBHOOK_SECRET)};
 try{await getDb().run(sql`select 1`);checks.database=true;}catch{}
 const healthy=checks.database;return Response.json({ok:healthy,checks,version:'workflow-v1'},{status:healthy?200:503});
}
