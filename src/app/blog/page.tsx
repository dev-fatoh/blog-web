import PostCard from "@/components/postCard/postCard";
import styles from "./blog.module.css";
import { Metadata } from "next";
import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import PostSearch from "@/components/searchPosts/PostSearch";
import { ILike } from "typeorm";
import { getCommentCounts } from "@/lib/comments";

export const metadata: Metadata = {
  title: "Blog | Creative Thought Agency",
  description: "Read the latest posts from Creative Thought Agency.",
};
export default async function Blog({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const db = await getDb();
  const posts = query
    ? ((await db.getRepository("Post").find({
        where: [{ title: ILike(`%${query}%`) }, { content: ILike(`%${query}%`) }],
        order: { createdAt: "desc" },
      })) as Post[])
    : ((await db.getRepository("Post").find({
        order: { createdAt: "desc" },
      })) as Post[]);

  const countsByPost = await getCommentCounts(posts.map((p) => p.id));
  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Recent posts {posts.length} post</h1>
        <PostSearch />
        {posts.length == 0 && <p>No Posts Found with {query}</p>}

        <p className={styles.subtitle}>Notes on frontend, Nextjs</p>
      </div>

      <div className={styles.container}>
        {posts.map((post: Post) => (
          <div key={post.id} className={styles.post}>
            <PostCard post={post} commentCount={countsByPost.get(post.id) ?? 0} />
          </div>
        ))}
      </div>
    </>
  );
}
