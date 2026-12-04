import { Post } from "@/entities/Post";
import { PostLike } from "@/entities/PostLike";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // 1. You must be signed in to like.
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  const db = await getDb();
  const post = await db.getRepository("Post").findOne({ where: { id: postId } });
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  // 2. One like per user: if this user already liked it, undo the like.
  const likeRepo = db.getRepository("PostLike");
  const existing = await likeRepo.findOne({ where: { userId, postId } });

  if (existing) {
    await likeRepo.remove(existing);
    await db.getRepository("Post").decrement({ id: postId }, "likes", 1);
    return NextResponse.json({ likes: post.likes - 1, liked: false });
  }

  // 3. Otherwise record the like and bump the counter.
  await likeRepo.save(likeRepo.create({ userId, postId }));
  await db.getRepository("Post").increment({ id: postId }, "likes", 1);
  return NextResponse.json({ likes: post.likes + 1, liked: true });
}
