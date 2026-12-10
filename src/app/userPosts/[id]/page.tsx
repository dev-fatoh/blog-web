import PostCard from "@/components/postCard/postCard";
import styles from "./userPosts.module.css";
import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { getCommentCounts } from "@/lib/comments";

export default async function userPosts({ params }: { params: Promise<{ id: string }> }) {
  const db = await getDb();
  const { id } = await params;

  const user = await db
    .getRepository("User")
    .findOne({ where: { id: Number(id) }, relations: { posts: true } });

  if (!user) return <p>posts Not Founds</p>;

  const countsByPost = await getCommentCounts(user.posts.map((p: Post) => p.id));
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Posted by {user.name}</h1>
      <div className={styles.postContainer}>
        {user?.posts.map((post: Post) => (
          <div key={post.id} className={styles.post}>
            <PostCard post={post} commentCount={countsByPost.get(post.id) ?? 0} />
          </div>
        ))}
      </div>
    </div>
  );
}
