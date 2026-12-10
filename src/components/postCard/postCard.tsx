import styles from "./postCard.module.css";
import Link from "next/link";
import PostImage from "../postImage/postImage";
import { Post } from "@/entities/Post";
import { excerpt } from "@/lib/format";
import { getDb } from "@/lib/data-source";
import UserInfo from "../userInfo/UserInfo";
import { notFound } from "next/navigation";
import { User } from "@/entities/User";
import { MessageCircle } from "lucide-react";

export default async function PostCard({
  post,
  commentCount,
}: {
  post: Post;
  commentCount: number;
}) {
  const db = await getDb();

  const user = (await db
    .getRepository("User")
    .findOne({ where: { id: post.authorId } })) as User;
  if (!user) return null;
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.imgContainer}>
          <PostImage
            src={post.photoUrl}
            alt={post.title}
            fill
            className={styles.img}
          />
        </div>
      </div>
      <div className={styles.bottom}>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.content}>
          <p className={styles.desc}>{excerpt(post.content)}</p>
          <span className={styles.comments}>
            {commentCount}
            <MessageCircle size={15}></MessageCircle>
          </span>
        </div>

        <UserInfo author={user} publishedAt={post.createdAt} />
        <Link href={`/blog/${post.id}`} className={styles.link}>
          READ MORE
        </Link>
      </div>
    </div>
  );
}
