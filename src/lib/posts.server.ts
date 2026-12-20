import "server-only";
import { In } from "typeorm";
import { getDb } from "@/lib/data-source";
import type { PostDTO } from "@/types/type";

const PAGE_SIZE = 6;

export async function getPostsPage(page: number) {
  const db = await getDb();

  const [posts, total] = await db.getRepository("Post").findAndCount({
    order: { createdAt: "DESC" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const postIds = posts.map((p) => p.id);
  const authorIds = [...new Set(posts.map((p) => p.authorId))];

  const [authors, countRows] = await Promise.all([
    authorIds.length
      ? db.getRepository("User").findBy({ id: In(authorIds) })
      : [],
    postIds.length
      ? db
          .getRepository("Comments")
          .createQueryBuilder("c")
          .select("c.postId", "postId")
          .addSelect("COUNT(*)", "count")
          .where("c.postId IN (:...postIds)", { postIds })
          .groupBy("c.postId")
          .getRawMany<{ postId: number; count: string }>()
      : [],
  ]);

  const authorMap = new Map(authors.map((u) => [u.id, u]));
  const countMap = new Map(
    countRows.map((r) => [Number(r.postId), Number(r.count)]),
  );

  const items: PostDTO[] = posts.flatMap((p) => {
    const a = authorMap.get(p.authorId);
    if (!a) return [];
    return [
      {
        id: p.id,
        title: p.title,
        content: p.content,
        photoUrl: p.photoUrl ?? "",
        createdAt: p.createdAt.toISOString(),
        authorId: p.authorId,
        likes: p.likes,
        author: {
          id: a.id,
          name: a.name,
          photoUrl: a.photoUrl ?? "/noavatar.png",
        },
        commentCount: countMap.get(p.id) ?? 0,
      },
    ];
  });

  return {
    items,
    meta: {
      page,
      pageSize: PAGE_SIZE,
      totalPosts: total,
      totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    },
  };
}
