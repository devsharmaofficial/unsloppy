import { and, eq, gt } from "drizzle-orm";
import { getDb } from "../db";
import { members, sessions } from "../db/schema";

const SESSION_DAYS = 30;
const encoder = new TextEncoder();
function hex(bytes: Uint8Array) { return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(""); }
function token(size = 32) { const bytes = new Uint8Array(size); crypto.getRandomValues(bytes); return hex(bytes); }
async function sha256(value: string) { return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)))); }

export async function hashPassword(password: string) {
  const salt = token(16);
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 120_000, hash: "SHA-256" }, key, 256);
  return `${salt}:${hex(new Uint8Array(bits))}`;
}
export async function verifyPassword(password: string, stored: string) {
  const [salt, expected] = stored.split(":"); if (!salt || !expected) return false;
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 120_000, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(bits)) === expected;
}
export function parseCookies(header: string | null) { return Object.fromEntries((header ?? "").split(";").map((part) => part.trim().split("=")).filter(([key, value]) => key && value)); }
export async function createSession(memberId: string) { const raw = token(); const now = Date.now(); const expiresAt = now + SESSION_DAYS * 86400000; await getDb().insert(sessions).values({ id: crypto.randomUUID(), memberId, tokenHash: await sha256(raw), expiresAt, createdAt: now, lastSeenAt: now }); return { raw, expiresAt }; }
export async function getCurrentMember(request: Request) { const raw = parseCookies(request.headers.get("cookie")).unsloppy_session; if (!raw) return null; const row = await getDb().select({ member: members, session: sessions }).from(sessions).innerJoin(members, eq(sessions.memberId, members.id)).where(and(eq(sessions.tokenHash, await sha256(raw)), gt(sessions.expiresAt, Date.now()))).get(); if (!row) return null; await getDb().update(sessions).set({ lastSeenAt: Date.now() }).where(eq(sessions.id, row.session.id)); return row.member; }
export async function revokeSession(request: Request) { const raw = parseCookies(request.headers.get("cookie")).unsloppy_session; if (raw) await getDb().delete(sessions).where(eq(sessions.tokenHash, await sha256(raw))); }
export function sessionCookie(raw: string, expiresAt: number) { return `unsloppy_session=${raw}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${Math.floor((expiresAt - Date.now()) / 1000)}`; }
export const clearSessionCookie = "unsloppy_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
