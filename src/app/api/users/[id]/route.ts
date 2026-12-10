import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  const db = await getDb();
  const user = await db
    .getRepository("User")
    .findOne({ where: { id: numericId }, relations: { posts: true } });
  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  // Allowlist: only safe fields go to the client. The old version
  // returned the whole user object, password hash included.
  return NextResponse.json({
    id: user.id,
    name: user.name,
    email: user.email,
    photoUrl: user.photoUrl,
    createdAt: user.createdAt,
    posts: user.posts,
  });
}
