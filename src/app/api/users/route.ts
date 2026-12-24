import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export async function GET() {
  const db = await getDb();
  const users = await db
    .getRepository("User")
    .createQueryBuilder("user")
    .select(["user.name", "user.email", "user.photoUrl"])
    .getMany();
  if (!users) {
    return NextResponse.json({ error: "Users not found." }, { status: 404 });
  }

  return NextResponse.json(users, { status: 200 });
}
