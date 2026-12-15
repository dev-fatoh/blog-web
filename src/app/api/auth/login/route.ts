import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { verifyPassword } from "@/lib/password";
import { setSession } from "@/lib/session";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const { email, password } = (body ?? {}) as {
    email?: unknown;
    password?: unknown;
  };

  const cleanEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";
  const cleanPassword = typeof password === "string" ? password : "";

  if (!EMAIL_REGEX.test(cleanEmail) || cleanPassword.length === 0) {
    return NextResponse.json(
      { error: "Please enter a valid email and password." },
      { status: 400 },
    );
  }

  const db = await getDb();

  const user = await db
    .getRepository(User)
    .findOne({ where: { email: cleanEmail } });
  // Generic message avoids leaking which accounts exist.
  if (
    !user ||
    !user.password ||
    !verifyPassword(cleanPassword, user.password)
  ) {
    return NextResponse.json(
      { error: "Incorrect email or password." },
      { status: 401 },
    );
  }

  await setSession(user.id);

  return NextResponse.json({ id: user.id, name: user.name, email: user.email });
}
