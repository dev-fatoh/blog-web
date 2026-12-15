import styles from "./UserInfo.module.css";
import PostImage from "../postImage/postImage";
import { formatDate } from "@/lib/format";
import type { AuthorDTO } from "@/types/type";
type PropsType = {
  author: AuthorDTO;
  publishedAt?: string | Date;
};
export default function UserInfo({ author, publishedAt }: PropsType) {
  return (
    <div className={styles.container}>
      <PostImage
        src={author?.photoUrl ?? "/noavatar.png"}
        alt={author?.name}
        width={50}
        height={50}
        className={styles.avatar}
      />
      <div className={styles.user}>
        <span className={styles.title}>AUTHOR</span>
        <span className={styles.username}>{author?.name}</span>
      </div>

      <div className={styles.publish}>
        <span className={styles.ptitle}>PUBLISH_AT</span>
        <span className={styles.pvalue}>{formatDate(publishedAt)}</span>
      </div>
    </div>
  );
}
