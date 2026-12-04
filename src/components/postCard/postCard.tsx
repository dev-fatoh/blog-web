import styles from "./postCard.module.css";
import Link from "next/link";
import PostImage from "../postImage/postImage";
import { Post } from "@/entities/Post";

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.imgContainer}>
          <PostImage src={post.photoUrl} alt={post.title} fill={true} />
        </div>
      </div>
      <div className={styles.bottom}>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.desc}>{post.content.slice(0,(post.content.indexOf(".") + 1))}</p>
        <Link href={`/blog/${post.id}`} className={styles.link}>
          READ MORE
        </Link>
      </div>
    </div>
  );
}
