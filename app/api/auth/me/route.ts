import { getCurrentMember } from "../../../../lib/auth-server";
export async function GET(request: Request) { const member = await getCurrentMember(request); return Response.json({ member: member ? { id: member.id, name: member.name, email: member.email, role: member.role, avatarUrl: member.avatarUrl } : null }); }
