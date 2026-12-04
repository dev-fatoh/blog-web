
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/**
 * The secret used to sign session cookies. Generate one with:
 *   openssl rand -hex 32
 * and put it in .env.local as SESSION_SECRET. Without it the app
 * refuses to create or read a session, instead of silently
 * falling back to an unsigned cookie.
 */
function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "SESSION_SECRET is not set. Generate one with `openssl rand -hex 32` and add it to .env.local.",
    );
  }
  return secret;
}

function sign(value: string): string {
  return createHmac("sha256", getSecret()).update(value).digest("hex");
}

/**
 * Persist the signed-in user's id in a signed httpOnly cookie.
 * The cookie value is `<userId>.<hmac>`, so changing the id
 * without knowing SESSION_SECRET makes the signature check fail.
 * Call from a Route Handler.
 */
export async function setSession(userId: number): Promise<void> {
  const cookieStore = await cookies();
  const value = String(userId);
  cookieStore.set(SESSION_COOKIE, `${value}.${sign(value)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

/** Remove the session cookie. Call from a Route Handler. */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/**
 * Read the current user's id from the session cookie, or null if
 * signed out or the cookie was tampered with. A forged id fails
 * the signature check and is treated as signed out.
 */
export async function getSessionUserId(): Promise<number | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE)?.value;
  if (!value) return null;

  const [id, signature] = value.split(".");
  if (!id || !signature) return null;

  const expected = Buffer.from(sign(id));
  const given = Buffer.from(signature);
  if (given.length !== expected.length) return null;
  if (!timingSafeEqual(given, expected)) return null;

  const numericId = Number(id);
  return Number.isInteger(numericId) && numericId > 0 ? numericId : null;
}
