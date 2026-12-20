import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const postId = Number((await params).id);
  if (!Number.isInteger(postId)) {
    return NextResponse.json({ error: "Bad post id" }, { status: 400 });
  }

  const db = await getDb();
  const post = await db
    .getRepository("Post")
    .findOne({ where: { id: postId } });
  if (!post)
    return NextResponse.json({ error: "Post Not Found" }, { status: 404 });

  const data = await db.getRepository("Comments").find({
    where: { postId },
    relations: { user: true },
    order: { createdAt: "desc" },
  });

  return NextResponse.json(
    {
      comments: data.map(({ user, ...rest }) => ({
        ...rest,
        user: {
          id: user.id,
          name: user.name,
          photoUrl: user.photoUrl,
        },
      })),
    },
    { status: 200 },
  );
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json(
      { error: "Please Login to comment" },
      { status: 401 },
    );
  }
  const postId = Number((await params).id);
  if (!Number.isInteger(postId)) {
    return NextResponse.json({ error: "Bad post id" }, { status: 400 });
  }
  const data = await req.json().catch(() => null);
  const body = typeof data?.body === "string" ? data.body.trim() : "";
  if (!body)
    return NextResponse.json(
      { error: "write something to comment" },
      { status: 400 },
    );
  if (body.length > 1000)
    return NextResponse.json({ error: "Too long" }, { status: 400 });

  const db = await getDb();
  const post = await db
    .getRepository("Post")
    .findOne({ where: { id: postId } });
  if (!post)
    return NextResponse.json({ error: "Post Not Found" }, { status: 404 });

  const repo = db.getRepository("Comments");
  await repo.save(repo.create({ body, postId, userId }));

  return NextResponse.json({ ok: true }, { status: 201 });
}
