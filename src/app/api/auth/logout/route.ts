import { clearSession } from "@/lib/session";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Every cookie either login method can set. Auth.js prefixes its
// cookies with __Secure- / __Host- in production (HTTPS), so clear
// both spellings. Chunked session tokens (.0, .1) included.
const AUTH_COOKIES = [
  "authjs.session-token",
  "__Secure-authjs.session-token",
  "authjs.session-token.0",
  "__Secure-authjs.session-token.0",
  "authjs.session-token.1",
  "__Secure-authjs.session-token.1",
  "authjs.csrf-token",
  "__Host-authjs.csrf-token",
  "authjs.callback-url",
  "__Secure-authjs.callback-url",
];

export async function POST() {
  await clearSession(); // app "session" cookie (email + GitHub bridge)
  const cookieStore = await cookies();
  for (const name of AUTH_COOKIES) {
    // Explicit expired cookie matching path=/ (delete() alone can
    // be overridden when middleware re-issues the session cookie).
    cookieStore.set(name, "", { path: "/", maxAge: 0, expires: new Date(0) });
  }
  return NextResponse.json({ ok: true });
}
