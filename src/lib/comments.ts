import "server-only";
import { getDb } from "./data-source";
import { CommentDTO } from "@/types/type";

export async function getCommentCounts(
  postIds: number[],
): Promise<Map<number, number>> {
  if (postIds.length === 0) return new Map();
  const db = await getDb();

  const rows = await db
    .getRepository("Comments")
    .createQueryBuilder("comment")
    .select("comment.postId", "postId")
    .addSelect("COUNT(*)", "count")
    .where("comment.postId IN (:...ids)", { ids: postIds })
    .groupBy("comment.postId")
    .getRawMany<{ postId: number; count: string }>();
  return new Map(rows.map((r) => [Number(r.postId), Number(r.count)]));
}
export async function getPostComments(
  postId: number,
): Promise<CommentDTO | null> {
  const res = await fetch(`api/posts/${postId}/comments`);
  if (!res.ok) throw new Error("Cant't get post comments");
  return res.json();
}
