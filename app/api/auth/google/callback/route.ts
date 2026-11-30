import { eq, or } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { members } from "@/db/schema";
import { createSession, sessionCookie } from "@/lib/auth-server";

export async function GET(request: Request) {
  const reqHeaders = await headers();
  const host = reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");
  const proto = reqHeaders.get("x-forwarded-proto") || "https";
  const baseUrl = host ? `${proto}://${host}` : new URL(request.url).origin;

  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const state = requestUrl.searchParams.get("state");
  const error = requestUrl.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent(`Google sign-in error: ${error}`)}`);
  }

  if (!code || !state) {
    return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("Missing authorization code or state.")}`);
  }

  const cookieStore = await cookies();
  const savedState = cookieStore.get("google_oauth_state")?.value;
  cookieStore.delete("google_oauth_state");

  if (!savedState || savedState !== state) {
    return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("Invalid OAuth state. Please try again.")}`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${baseUrl}/api/auth/google/callback`;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("Google OAuth credentials are not configured.")}`);
  }

  try {
    // Exchange authorization code for tokens
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      const errBody = await tokenResponse.text();
      console.error("Google token exchange error:", errBody);
      return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent(`Token exchange error: ${errBody}`)}`);
    }

    const tokens = (await tokenResponse.json()) as { access_token?: string; id_token?: string };
    if (!tokens.access_token) {
      return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("No access token received from Google.")}`);
    }

    // Retrieve user profile from Google
    const userinfoResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });

    if (!userinfoResponse.ok) {
      return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("Failed to retrieve user profile from Google.")}`);
    }

    const profile = (await userinfoResponse.json()) as {
      id: string;
      email: string;
      name?: string;
      picture?: string;
    };

    if (!profile.email) {
      return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent("Google profile did not contain an email address.")}`);
    }

    const email = profile.email.toLowerCase().trim();
    const name = profile.name?.trim() || email.split("@")[0];
    const avatarUrl = profile.picture || null;
    const googleId = profile.id;

    const db = getDb();

    // Check if member exists by googleId or email
    let member = await db
      .select()
      .from(members)
      .where(or(eq(members.googleId, googleId), eq(members.email, email)))
      .get()
      .catch((e) => {
        console.warn("Lookup by googleId/email failed, retrying by email:", e);
        return db.select().from(members).where(eq(members.email, email)).get();
      });

    const now = Date.now();

    if (!member) {
      // Create new member with a fallback passwordHash for SQLite NOT NULL constraint
      const newMember = {
        id: crypto.randomUUID(),
        name,
        email,
        passwordHash: `oauth:google:${googleId}`,
        role: "customer" as const,
        avatarUrl,
        googleId,
        createdAt: now,
        updatedAt: now,
      };

      try {
        await db.insert(members).values(newMember);
      } catch (insertErr) {
        console.warn("Insert with googleId failed, falling back without googleId column:", insertErr);
        // Fallback in case SQLite table schema in Turso doesn't have google_id column yet
        await db.insert(members).values({
          id: newMember.id,
          name: newMember.name,
          email: newMember.email,
          passwordHash: newMember.passwordHash,
          role: newMember.role,
          avatarUrl: newMember.avatarUrl,
          createdAt: newMember.createdAt,
          updatedAt: newMember.updatedAt,
        });
      }
      member = newMember;
    } else {
      // Update existing member
      try {
        const updates: { updatedAt: number; googleId?: string; avatarUrl?: string; name?: string } = { updatedAt: now };
        if (googleId) updates.googleId = googleId;
        if (!member.avatarUrl && avatarUrl) updates.avatarUrl = avatarUrl;
        if (!member.name && name) updates.name = name;
        await db.update(members).set(updates).where(eq(members.id, member.id));
      } catch (updateErr) {
        console.warn("Could not update googleId on existing member:", updateErr);
      }
    }

    // Create session
    const session = await createSession(member.id);
    const response = NextResponse.redirect(`${baseUrl}/workspace`);
    response.headers.set("Set-Cookie", sessionCookie(session.raw, session.expiresAt));
    return response;
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("Google auth callback error:", err);
    return NextResponse.redirect(`${baseUrl}/sign-in?error=${encodeURIComponent(errorMsg)}`);
  }
}
