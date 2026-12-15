import PostCard from "@/components/postCard/postCard";
import styles from "./userPosts.module.css";
import { Post } from "@/entities/Post";
import { User } from "@/entities/User";
import { getDb } from "@/lib/data-source";
import { getCommentCounts } from "@/lib/comments";
import type { PostDTO } from "@/types/type";

export default async function userPosts({ params }: { params: Promise<{ id: string }> }) {
  const db = await getDb();
  const { id } = await params;

  const user = await db
    .getRepository(User)
    .findOne({ where: { id: Number(id) }, relations: { posts: true } });

  if (!user) return <p>posts Not Founds</p>;

  const countsByPost = await getCommentCounts(user.posts.map((p: Post) => p.id));
  const author = {
    id: user.id,
    name: user.name,
    photoUrl: user.photoUrl ?? "/noavatar.png",
  };
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Posted by {user.name}</h1>
      <div className={styles.postContainer}>
        {user.posts.map((post: Post) => {
          const dto: PostDTO = {
            id: post.id,
            title: post.title,
            content: post.content,
            photoUrl: post.photoUrl ?? "",
            createdAt: post.createdAt.toISOString(),
            authorId: post.authorId,
            author,
            commentCount: countsByPost.get(post.id) ?? 0,
          };
          return (
            <div key={post.id} className={styles.post}>
              <PostCard post={dto} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
