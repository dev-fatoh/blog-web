import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await getDb();
  const user = await User.findOne({ where: { id: Number(id) }, relations: { posts: true } });
  return NextResponse.json(user);
}
