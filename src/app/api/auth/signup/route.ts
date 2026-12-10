import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { hashPassword } from "@/lib/password";
import { setSession } from "@/lib/session";
import { NextResponse } from "next/server";

// Sign-up is a state-changing request; never cache it.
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

  const { name, email, password } = (body ?? {}) as {
    name?: unknown;
    email?: unknown;
    password?: unknown;
  };

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";
  const cleanPassword = typeof password === "string" ? password : "";

  if (cleanName.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 },
    );
  }
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (cleanPassword.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 400 },
    );
  }

  const db = await getDb();

  // Core requirement: if the account already exists, signal the client to redirect.

  const existing = await db
    .getRepository("User")
    .findOne({ where: { email: cleanEmail } });
  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists.", exists: true },
      { status: 409 },
    );
  }

  const user = new User();
  user.name = cleanName;
  user.email = cleanEmail;
  user.password = hashPassword(cleanPassword);
  await db.getRepository("User").save(user);

  await setSession(user.id);

  return NextResponse.json(
    { id: user.id, name: user.name, email: user.email },
    { status: 201 },
  );
}
