import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

import { getSessionUserId } from "@/lib/session";

type RouteContext = { params: Promise<{ id: string }> };
export async function GET(_req: Request, { params }: RouteContext) {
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

export async function PUT(request: Request, { params }: RouteContext) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // In Next.js 15+/16, params is a Promise
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  const body = (await request.json().catch(() => null)) as {
    title?: unknown;
    content?: unknown;
    photoUrl?: unknown;
  } | null;

  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";
  const photoUrl =
    typeof body?.photoUrl === "string" && body.photoUrl.trim()
      ? body.photoUrl.trim()
      : null;

  if (title.length < 2) {
    return NextResponse.json(
      { error: "Please enter a title." },
      { status: 400 },
    );
  }
  if (content.length < 1) {
    return NextResponse.json(
      { error: "Please enter some content." },
      { status: 400 },
    );
  }

  const db = await getDb();
  const repo = db.getRepository("Post");

  const post = await repo.findOneBy({ id });
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
  if (post.authorId !== userId) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  post.title = title;
  post.content = content;
  post.photoUrl = photoUrl;
  await repo.save(post);

  return NextResponse.json({
    id: post.id,
    title: post.title,
    content: post.content,
    photoUrl: post.photoUrl,
  });
}
export async function DELETE(_request: Request, { params }: RouteContext) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }
  const db = await getDb();
  const repo = db.getRepository("Post");
  const post = await repo.findOneBy({ id });
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
  if (post.authorId !== userId) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  // post_like has no FK cascade — clean it up first.
  // comments DO cascade via FK ON DELETE CASCADE.
  await db.getRepository("PostLike").delete({ postId: id });
  await repo.remove(post);
  return NextResponse.json({ ok: true });
}
