import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number(searchParams.get("limit")) || 10),
  );
  const db = await getDb();
  const posts = await db.getRepository("Post").find({
    skip: (page - 1) * limit,
    take: limit,
    order: { id: "asc" },
  });
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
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
  const post = repo.create({
    title,
    content,
    photoUrl,
    authorId: userId,
    likes: 0,
  });
  await repo.save(post);

  return NextResponse.json(
    {
      id: post.id,
      title: post.title,
      content: post.content,
      photoUrl: post.photoUrl,
    },
    { status: 201 },
  );
}
