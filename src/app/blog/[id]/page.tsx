import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import styles from "./singlePost.module.css";
import PostImage from "@/components/postImage/postImage";
import LikeButton from "@/components/likeButton/likeButton";
import { Post } from "@/entities/Post";
import { PostLike } from "@/entities/PostLike";
import { Comments } from "@/entities/Comments";
import { getDb } from "@/lib/data-source";
import Link from "next/link";
import { getSessionUserId } from "@/lib/session";
import UserInfo from "@/components/userInfo/UserInfo";
import CommentForm from "@/components/commentForm/commentForm";
import Image from "next/image";

// Memoized per request so generateMetadata and the page share one query.
const getPost = cache(async (id: string): Promise<Post | null> => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const db = await getDb();
  const post = (await db.getRepository(Post).findOne({
    where: { id: numericId },
    relations: { author: true },
  })) as Post | null;

  return post;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.content.slice(0, 160),
  };
}
export default async function SinglePost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const {
    title,
    photoUrl,
    author,
    content,
    id: postId,
    likes,
    createdAt,
  } = post;
  const db = await getDb();

  const comments = await db.getRepository(Comments).find({
    where: { postId },
    relations: { user: true },
    order: { createdAt: "desc" },
  });

  const userId = await getSessionUserId();
  let initialLiked = false;
  if (userId) {
    const db = await getDb();
    initialLiked = !!(await db.getRepository(PostLike).findOne({
      where: { userId, postId },
    }));
  }

  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <PostImage src={photoUrl} alt={title} fill className={styles.img} />
      </div>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.details}>
          <UserInfo author={author} publishedAt={createdAt} />
          <LikeButton
            postId={postId}
            initialLikes={likes}
            initialLiked={initialLiked}
          />
        </div>
        <div className={styles.content}>{content}</div>
        <section className={styles.comments}>
          <div className={styles.commentHeader}>
            <h2 className={styles.commentsTitle}>
              Comments ({comments.length})
            </h2>
            <CommentForm postId={postId} />
          </div>
          {comments.length > 0 && (
            <ul className={styles.commentList}>
              {comments.map((comment) => (
                <li key={comment.id} className={styles.comment}>
                  <div className={styles.commentHead}>
                    <div className={styles.commentInfo}>
                      <Image
                        className={styles.commentAuthorPhoto}
                        src={comment.user.photoUrl || "/noavatar.png"}
                        alt={comment.user.name}
                        width={10}
                        height={10}
                      />
                      <span className={styles.commentAuthor}>
                        {comment.user.name}
                      </span>
                    </div>
                    <time className={styles.commentDate}>
                      {new Date(comment.createdAt).toLocaleDateString("en-GB")}
                    </time>
                  </div>
                  <p className={styles.commentBody}>{comment.body}</p>
                </li>
              ))}
            </ul>
          )}
          {!userId && (
            <p className={styles.commentLogin}>Log in to write a comment.</p>
          )}
        </section>
        <Link className={styles.link} href={`/userPosts/${author?.id}`}>
          see all my posts {">>"}
        </Link>
      </div>
    </div>
  );
}
