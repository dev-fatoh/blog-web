import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await getDb();
  const post = await Post.findOne({ where: { id: Number(id) }, relations: { author: true } });
  return NextResponse.json(post);
}
