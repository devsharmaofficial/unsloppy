import { clearSessionCookie, revokeSession } from "../../../../lib/auth-server";
export async function POST(request: Request) { await revokeSession(request); return Response.json({ ok: true }, { headers: { "Set-Cookie": clearSessionCookie } }); }
