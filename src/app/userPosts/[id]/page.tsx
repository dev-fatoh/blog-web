import styles from "./userPosts.module.css";
import UserCard from "@/components/userCard/userCard";
import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";

export default async function userPosts({ params }: { params: Promise<{ id: string }> }) {
  const db = await getDb();
  const { id } = await params;

  const user = await db.getRepository("User").findOne({ where: { id: Number(id) }, relations: { posts: true } });

  if (!user) return <p>posts Not Founds</p>;
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Posts by {user.name}</h1>
      <div className={styles.postContainer}>
        {user?.posts.map((post: Post) => (
          <div key={post.id} className={styles.post}>
            <UserCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}
