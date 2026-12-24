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
  const rawNext = new URL(request.url).searchParams.get("next") || "/";
  // Only allow same-site paths: block https://evil.com and //evil.com
  const next =
    rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/";
  return NextResponse.redirect(new URL(next, request.url));
}
