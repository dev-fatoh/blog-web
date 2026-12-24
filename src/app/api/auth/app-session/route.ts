import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDb } from "@/lib/data-source";
import { setSession } from "@/lib/session";

export async function GET(request: Request) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.redirect(new URL("/login?error=github", request.url));
  }

  const db = await getDb();
  const user = await db
    .getRepository("User")
    .findOne({ where: { email: email.toLowerCase() } });

  if (!user) {
    return NextResponse.redirect(new URL("/signup", request.url));
  }

  await setSession(user.id);
  const next = new URL(request.url).searchParams.get("next") || "/";
  return NextResponse.redirect(new URL(next, request.url));
}
