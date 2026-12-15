import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ user: null });
  }

  const db = await getDb();
  const user = await db
    .getRepository(User)
    .findOne({ where: { id: userId } });
  if (!user) {
    return NextResponse.json({ user: null });
  }

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      img: user.photoUrl,
    },
  });
}
