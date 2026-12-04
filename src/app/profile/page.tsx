import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { formatDate } from "@/lib/format";
import { User } from "@/entities/User";
import ProfileAvatar from "@/components/profileAvatar/profileAvatar";
import UserCard from "@/components/userCard/userCard";
import NewPostModal from "@/components/newPostModal/newPostModal";
import styles from "./profile.module.css";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your account profile and recent posts.",
};

export default async function ProfilePage() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/login");

  const db = await getDb();
  const user = (await db.getRepository("User").findOne({
    where: { id: userId },
    relations: { posts: true },
  })) as User | null;
  if (!user) redirect("/login");

  const posts = user.posts ?? [];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <ProfileAvatar
          initialUrl={user.photoUrl ?? "/noavatar.png"}
          name={user.name}
        />
        <div className={styles.info}>
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.email}>{user.email}</p>
          <p className={styles.meta}>
            Member since {formatDate(user.createdAt, { dateStyle: "long" })}
          </p>
          <p className={styles.meta}>{posts.length} posts</p>
          <Link className={styles.link} href={`/userPosts/${user.id}`}>
            View all posts
          </Link>
          <div className={styles.actions}>
            <NewPostModal />
          </div>
        </div>
      </header>

      <section className={styles.posts}>
        <h2 className={styles.postsTitle}>Recent posts</h2>
        {posts.length === 0 ? (
          <p className={styles.empty}>You have not published any posts yet.</p>
        ) : (
          <div className={styles.grid}>
            {posts.slice(0, 6).map((post) => (
              <UserCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}