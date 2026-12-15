import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  const db = await getDb();
  const post = (await db.getRepository("Post").findOne({
    where: { id: postId },
    relations: { author: true },
  })) as Post | null;

  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({
    id: post.id,
    title: post.title,
    content: post.content,
    photoUrl: post.photoUrl ?? "",
    likes: post.likes,
    createdAt: post.createdAt,
    author: post.author && {
      id: post.author.id,
      name: post.author.name,
      photoUrl: post.author.photoUrl ?? "/noavatar.png",
    },
  });
}
