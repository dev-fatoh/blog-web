import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  const db = await getDb();
  const repo = db.getRepository("Post");
  const post = (await repo.findOne({ where: { id: numericId } })) as Post | null;
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  // Atomic increment so concurrent likes don't clobber each other.
  await repo.increment({ id: numericId }, "likes", 1);

  const updated = (await repo.findOne({ where: { id: numericId } })) as Post | null;
  return NextResponse.json({ likes: updated?.likes ?? post.likes + 1 });
}