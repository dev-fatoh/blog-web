import styles from "./postCard.module.css";
import Link from "next/link";
import PostImage from "../postImage/postImage";
import { excerpt } from "@/lib/format";
import UserInfo from "../userInfo/UserInfo";
import { MessageCircle } from "lucide-react";
import type { PostDTO } from "@/types/type";

export default function PostCard({ post }: { post: PostDTO }) {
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
            {post.commentCount}
            <MessageCircle size={15}></MessageCircle>
          </span>
        </div>

        <UserInfo author={post.author} publishedAt={post.createdAt} />
        <Link href={`/blog/${post.id}`} className={styles.link}>
          READ MORE
        </Link>
      </div>
    </div>
  );
}
