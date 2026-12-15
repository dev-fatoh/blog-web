import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { formatDate } from "@/lib/format";
import { User } from "@/entities/User";
import ProfileAvatar from "@/components/profileAvatar/profileAvatar";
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
        <div className={styles.about}>
          <h2 className={styles.jobTitle}>Web Design , Art Direction, UI/UX</h2>
          <p>
            Designer and front-end developer focused on clean, accessible
            interfaces. I write about React, Next.js, and visual design, and I
            am always glad to collaborate on new ideas.
          </p>
        </div>
      </header>
    </div>
  );
}
